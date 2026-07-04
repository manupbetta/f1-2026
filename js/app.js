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
            
            const container = document.getElementById("visao-geral-container");
            if (container) {
                console.log("Container encontrado! Injetando texto...");
                container.innerHTML = `<div class="visao-geral-box"><p>${dados.visaoGeral}</p></div>`;
            } else {
                console.log("Container 'visao-geral-container' NÃO foi encontrado nesta página.");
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