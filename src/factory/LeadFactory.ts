export interface Lead {
    id: string;
    nome: string;
    telefone: string;
    origem: string;
    veiculo: string;
    estagio: string;
    status: string;
}

// Padrão Criacional: Factory Method
// O lead deve ser criado com estagio "Contato inicial" e o status "Aberto"
// Utilizamos o Factory para criar a lógica de validação de origens que são permitidas

export class LeadFactory {
    static create(dados: { nome: string; telefone: string; origem: string; veiculo: string;}) : Lead {
        if (!dados || !dados.origem) {
            throw new Error("Dados da lead incompletos ou não enviados.")
        }
        const origensValidas = ["Visita Presencial", "Telefone", "WhatsApp", "Instagram"];

        if (!origensValidas.includes(dados.origem)) {
            throw new Error("Origem inválida. Use: Visita Presencial, Telefone, WhatsApp ou Instagram.")
        }

        return {
            id: Math.random().toString(36).substring(7),
            ...dados,
            estagio: "Contato inicial",
            status: "Aberto"
        };
    }
}