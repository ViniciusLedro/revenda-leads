import express from 'express';
import { LeadService } from './services/LeadService';
import { MongoConnection } from './database/MongoConnection';

const app = express();
app.use(express.json());

app.use(express.static('public'));

MongoConnection.getInstance();

const leadService = new LeadService();


app.post('/leads', async (req, res) => {
    try {
        const lead = await leadService.criarLead(req.body);
        return res.status(201).json(lead); 
    } catch (error: any) {
        return res.status(400).json({ error: error.message });
    }
});

app.get('/leads', async (req, res) => {
    try {
        const leads = await leadService.listarLeads();
        return res.json(leads); 
    } catch (error) {
        return res.status(500).json({ error: "Erro ao buscar" });
    }
});


app.patch('/leads/:id/avancar', (req, res) => {
  try {
    const lead = leadService.evoluirNegociacao(req.params.id);
    res.json(lead);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));