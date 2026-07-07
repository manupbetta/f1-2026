// Aguarda o HTML carregar completamente antes de rodar o script
document.addEventListener("DOMContentLoaded", () => {
    console.log("Script carregado com sucesso!");
    
    fetch("./js/dados.json")
        .then(response => {
            console.log("Resposta do servidor recebida:", response.status);
            return response.json();
        })
        .then(dados => {
            console.log("Dados do JSON carregados:", dados);
            
            // Página Visão Geral (Index)
            const containerVisaoGeral = document.getElementById("visao-geral-container");
            if (containerVisaoGeral) {
                console.log("Container encontrado! Injetando texto...");
                containerVisaoGeral.innerHTML = `<div class="visao-geral-box"><p>${dados.visaoGeral}</p></div>`;
            } 
            // Pagina de Equipes
            const containerEquipes = document.getElementById("equipes-container");
            if(containerEquipes){
                renderizarEquipes(dados.equipes);
            }

            // Página de Pilotos
            const containerPilotos = document.getElementById("pilotos-container");
            if(containerPilotos){
                renderizarPilotos(dados.pilotos);
            }

            // Página de Calendário
            const containerCalendario = document.getElementById("calendario-container");
            if(containerCalendario){
                renderizarCalendario(dados.calendario);
            }
        })
        .catch(error => console.error("Erro crítico no fetch:", error));
});

// Função para a Página Inicial
function renderizarVisaoGeral(dados){
    const container = document.getElementById("visao-geral-container");
   container.innerHTML = `
        <div class="visao-geral-box">
            <p>${dados.visaoGeral}</p>
        </div>
    `;
}

function renderizarEquipes(equipes){
    const container = document.getElementById("equipes-container");
    container.innerHTML = "";
    equipes.forEach(equipe => {
        container.innerHTML += `
            <div class="card">
                <h3>${equipe.nome}</h3>
                <p><strong>Motor:</strong> ${equipe.motor}</p>
                <p><strong>Sede:</strong> ${equipe.sede}</p>
                <a href="${equipe.website}" target="_blank" style="display: block; width: fit-content; margin-top: 15px; padding: 8px 14px; background-color: #e10600; color: #ffffff; text-decoration: none; border-radius: 4px; font-size: 0.85rem; font-weight: bold;">Visitar Site Oficial 🌐</a>
            </div>
        `;
    });
}

function renderizarPilotos(pilotos){
    const container = document.getElementById("pilotos-container");
    container.innerHTML = "";
    pilotos.forEach(piloto => {
        container.innerHTML += `
            <div class="card">
                <span class="destaque-numero".#${piloto.numero}</span>
                <h3>${piloto.nome}</h3>
                <p><strong>Equipe:</strong> ${piloto.equipeId.toUpperCase()}</p>
                <p><strong>País:</strong> ${piloto.pais}</p>
            </div>
        `;
    });
}

function renderizarCalendario(corridas){
    const container = document.getElementById("calendario-container");
    container.innerHTML = "";
    corridas.forEach(corrida => {
        let classeStatus = corrida.status === "Finalizada" ? "status-finalizada" :
        corrida.status === "Agendada" ? "status-agendada" : "status-cancelada";

        let podioHTML = (corrida.status === "Finalizada" && corrida.podio.length > 0) ?
            `<div class="podio-box"><strong>🏆 Vencedor:</strong> ${corrida.podio[0]}</div>` : "";
        
        container.innerHTML += `
            <div class="card-corrida">
                <span class="badge-status ${classeStatus}">${corrida.status}</span>
                <h3>GP da ${corrida.grandePremio}</h3>
                <p><strong>📍Circuito: </strong> ${corrida.circuito}</p>
                <p><strong>📅 Data:</strong> ${corrida.data}</p>
                ${podioHTML}
            </div>
        `;
    });
}