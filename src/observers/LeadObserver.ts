import { Lead } from "../factory/LeadFactory";

export interface Observer {
    update(lead: Lead): void;
}

// O observador que apenas loga a mudança no console
export class LogObserver implements Observer {
    update(lead: Lead) {
        console.log(`[NOTIFICAÇÃO] Lead ${lead} avançou para o estágio: ${lead.estagio}`);
    }
}