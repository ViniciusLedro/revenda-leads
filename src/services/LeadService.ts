import { Lead, LeadFactory } from "../factory/LeadFactory";
import { ContatoInicialState, PropostaState, FinalizadoState} from "../states/LeadState";
import { LogObserver, Observer } from "../observers/LeadObserver";
import { LeadModel } from "../models/LeadModel";

// Padrão Estrutural: Facade
// Utilizamos para simplificar o fluxo de criação e atualização para o Controller

export class LeadService {
    private leads: Lead[] = [];
    private observers: Observer[] = [new LogObserver()];

    async criarLead(dados: any) {
        // Factory garante estágio "Contato inicial" e status "Aberto" 
        const dadosValidados = LeadFactory.create(dados); 
        const novaLead = new LeadModel(dadosValidados);
        return await novaLead.save();
    }

    async listarLeads() {
        // .lean() transforma o documento do Mongoose em um objeto JS puro,
        // garantindo que o _id fique acessível para o seu app.js [cite: 52]
        return await LeadModel.find().lean(); 
    }


   
    async evoluirNegociacao(id: string) { 
        if (!id || id === "undefined") {
            throw new Error("ID da lead inválido ou não fornecido.");
        }
        const lead = await LeadModel.findById(id);
        if (!lead) throw new Error("Lead não encontrada!");

        // Aplicamos o Padrão State para validar a transição 
        let state;
        if (lead.estagio === "Contato inicial") state = new ContatoInicialState();
        else if (lead.estagio === "Enviou proposta") state = new PropostaState();
        else state = new FinalizadoState(); // Bloqueia se já estiver finalizada 

        // O State altera o objeto lead localmente
        state.avancar(lead as any);

        // 2. Persistimos a mudança no MongoDB 
        await LeadModel.updateOne({ _id: id }, { 
            estagio: lead.estagio, 
            status: lead.status 
        });

        
        this.observers.forEach(obs => obs.update(lead as any));

        return lead;
    }
}
