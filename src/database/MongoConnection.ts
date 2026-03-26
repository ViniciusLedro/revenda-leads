import mongoose from 'mongoose';

export class MongoConnection {
    private static instance: MongoConnection;

    private constructor() {
        this.connect();
    }

    public static getInstance(): MongoConnection {
        if (!MongoConnection.instance) {
            MongoConnection.instance = new MongoConnection();
        }
        return MongoConnection.instance;
    }

    private async connect() {
        try {
            await mongoose.connect('mongodb://localhost:27017/revenda_leads');
            console.log("Conectado ao MongoDB com sucesso!");
        } catch (error) {
            console.error("Erro ao conectar ao MongoDB:", error);
        }
    }
}