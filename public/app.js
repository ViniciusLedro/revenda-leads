// Definimos a função no escopo global para o botão onclick encontrá-la
window.avancarLead = async function(id) {
    if (!id || id === 'undefined') {
        alert("Erro: ID da lead não encontrado.");
        return;
    }

    try {
        const response = await fetch(`/leads/${id}/avancar`, { method: 'PATCH' });
        
        if (response.ok) {
            await carregarLeads(); // Requisito 3: Evolução da negociação [cite: 59, 60]
        } else {
            const err = await response.json();
            alert(err.error); // Exibe erro se o Padrão State bloquear [cite: 83, 84]
        }
    } catch (error) {
        console.error('Erro ao evoluir lead:', error);
    }
};

async function carregarLeads() {
    try {
        const response = await fetch('/leads');
        const leads = await response.json();
        
        const tableBody = document.getElementById('leadsTableBody');
        tableBody.innerHTML = '';

        const listaLeads = Array.isArray(leads) ? leads : [];

        listaLeads.forEach(lead => {
            const id = lead._id || lead.id;
            const row = `
                <tr>
                    <td>${lead.nome}</td>
                    <td>${lead.veiculo}</td>
                    <td><span class="status-badge">${lead.estagio}</span></td>
                    <td>
                        <button class="btn-avancar" onclick="avancarLead('${id}')">
                            Avançar Estágio
                        </button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    } catch (error) {
        console.error('Erro ao carregar leads:', error);
    }
}

document.getElementById('leadForm').onsubmit = async (e) => {
    e.preventDefault();
    
    const data = {
        nome: document.getElementById('nome').value,
        telefone: document.getElementById('telefone').value,
        origem: document.getElementById('origem').value,
        veiculo: document.getElementById('veiculo').value
    };

    try {
        const response = await fetch('/leads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            e.target.reset();
            await carregarLeads(); // Requisito 2: Listagem após cadastro 
        } else {
            const err = await response.json();
            alert('Erro: ' + err.error);
        }
    } catch (error) {
        console.error('Erro ao salvar:', error);
    }
};

// Inicializa a lista ao carregar a página
carregarLeads();