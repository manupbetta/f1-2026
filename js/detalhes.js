document.addEventListener("DOMContentLoaded", () => {
    // Pegar o parâmetro "etapa" que está na URL da página
    const parametros = new URLSearchParams(window.location.search);
    const etapaClicada = parametros.get("etapa");

    if(!etapaClicada){
        console.error("Etapa não informada na URL");
        return;
    }

    // Fazer o fetch do arquivo JSON de dados
    fetch("js/dados.json")
        .then(resposta => resposta.json())
        .then(dados => {
            // Encontrar a corrida correspondente á etapa clicada
            const corrida = dados.calendario.find(c => c.etapa == etapaClicada);

            if(corrida) {
                exibirDetalhesCorrida(corrida);
            } else {
                console.error("Corrida não encontrada para a etapa: , etapaClicada");
            }
        })
        .catch(erro => confirm.error("Erro ao carregar dados.json", erro));
});

// Manipular o DOM para renderizar as informações
function exibirDetalhesCorrida(corrida){
    document.getElementById("nome-gp").innerText = `GP da ${corrida.grandePremio}`;
    document.getElementById("nome-circuito").innerText = corrida.circuito;
    document.getElementById("data-gp").innerText = `Data da Prova: ${corrida.data}`;
    document.getElementById("imagem-circuito").src = `img/circuitos/${corrida.etapa}.png`;

    // Pegando as listas do HTML
    const listaPodio = document.getElementById("lista-podio");
    const listaDnfs = document.getElementById("lista-dnfs");


    // Limpar conteúdos anteriores
    listaPodio.innerHTML = "";
    listaDnfs.innerHTML = "";

    // Renderizar pódio
    if(corrida.podio && corrida.podio.length > 0) {
        corrida.podio.forEach(piloto => {
            listaPodio.innerHTML += `<li>${piloto}</li>`;
        });
    } else {
        listaPodio.innerHTML = "<li>Corrida ainda não realizada ou cancelada.</li>";
    }

    // Renderizar DNFs
    if(corrida.dnfs && corrida.dnfs.length > 0) {
        corrida.dnfs.forEach(piloto => {
            listaDnfs.innerHTML += `<li>❌ ${piloto}</li>`;
        });
    } else {
        listaDnfs.innerHTML = "<li>Nenhum abandono registrado.</li>";
    }
}