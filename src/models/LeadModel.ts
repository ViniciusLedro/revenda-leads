import mongoose, { Schema, Document } from 'mongoose';

export interface ILead extends Document {
    nome: string;
    telefone: string;
    origem: string;
    veiculo: string;
    estagio: string;
    status: string;
}

const LeadSchema: Schema = new Schema({
    nome: { type: String, required: true },
    telefone: { type: String, required: true },
    origem: { type: String, required: true },
    veiculo: { type: String, required: true },
    estagio: { type: String, default: "Contato inicial" }, 
    status: { type: String, default: "Aberto" }           
});

export const LeadModel = mongoose.model<ILead>('Lead', LeadSchema);