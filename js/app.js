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
    if (!container) return;
    container.innerHTML = "";

    pilotos.forEach(piloto => {
        // Separa o nome para gerar as iniciais
        const partesNome = piloto.nome.split(" ");
        let iniciais = "";
        if (partesNome.length >= 2) {
            iniciais = partesNome[0][0] + partesNome[partesNome.length - 1][0];
        } else {
            iniciais = piloto.nome.substring(0,2);
        }

        iniciais = iniciais.toUpperCase();

        container.innerHTML += `
            <div class="card" style="display: flex; align-items: center; padding: 20px; gap: 25px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); border-radius: 8px;">
                
                <!-- Monograma de Texto substituindo o espaço em branco -->
                <div style="font-family: 'Arial Black', sans-serif; font-size: 2.2rem; font-weight: 900; color: #e10600; min-width: 110px; text-align: center; letter-spacing: -2px; line-height: 1;">
                    ${iniciais}${piloto.numero}
                </div>
                
                <!-- Informações do Piloto -->
                <div style="flex-grow: 1;">
                    <h3 style="margin: 0 0 5px 0; font-size: 1.2rem;">${piloto.nome}</h3>
                    <p style="margin: 2px 0; color: #666; font-size: 0.9rem;"><strong>#${piloto.numero}</strong></p>
                    <p style="margin: 2px 0; color: #666; font-size: 0.9rem;"><strong>Equipe:</strong> ${piloto.equipeId.toUpperCase()}</p>
                    <p style="margin: 2px 0; color: #666; font-size: 0.9rem;"><strong>País:</strong> ${piloto.pais}</p>
                </div>
            </div>
        `;
    });
}

function renderizarCalendario(corridas){
    const container = document.getElementById("calendario-container");
    container.style.display = "grid";
    container.style.gridTemplateColumns = "repeat(auto-fit, minmax(300px, 1fr))";
    container.style.gridAutoRows = "1fr";
    container.style.gap = "20px";
    container.style.padding = "20px";
    
    container.innerHTML = "";
    corridas.forEach(corrida => {
        let classeStatus = corrida.status === "Finalizada" ? "status-finalizada" :
        corrida.status === "Agendada" ? "status-agendada" : "status-cancelada";

        let podioHTML = (corrida.status === "Finalizada" && corrida.podio.length > 0) ?
            `<div class="podio-box"><strong>🏆 Vencedor:</strong> ${corrida.podio[0]}</div>` : "";
        
        container.innerHTML += `
            <a href="detalhes.html?etapa=${corrida.etapa}" style="text-decoration: none; color: inherit;">
                <div class="card-corrida">
                    <span class="badge-status ${classeStatus}">${corrida.status}</span>
                    <h3>GP da ${corrida.grandePremio}</h3>
                    <p><strong>📍Circuito: </strong> ${corrida.circuito}</p>
                    <p><strong>📅 Data:</strong> ${corrida.data}</p>
                    ${podioHTML}
                </div>
            </a>
        `;
    });
}