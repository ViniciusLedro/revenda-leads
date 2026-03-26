import { Lead } from "../factory/LeadFactory";

export interface LeadState {
    avancar(lead: Lead): void;
}

// Padrão Comportamental: State
// Utilizamos para impedir mudanças incoerentes e assegurar que uma lead finalizada não avance, criamos estados especificos.

export class ContatoInicialState implements LeadState {
    avancar(lead: Lead) {
        lead.estagio = "Enviou proposta";
        lead.status = "Em negociação"
    }
}

export class PropostaState implements LeadState {
     avancar(lead: Lead) {
        lead.estagio = "Aguardando reposta do cliente";
     }
}

export class FinalizadoState implements LeadState {
     avancar(lead: Lead) { 
        throw new Error("Negociação finalizada. Não é possível alterar.");
    }
}