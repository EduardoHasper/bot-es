// Seleciona todos os botões de avanço
const botoesAvancar = document.querySelectorAll('.btn-proximo');

// Adiciona o evento para cada botão de forma mais moderna
botoesAvancar.forEach(botao => {
    botao.addEventListener('click', () => {
        // Seleciona o passo que está visível no momento
        const passoAtual = document.querySelector('.ativo');
        
        // Define qual será o próximo passo usando o dataset do botão
        const proximoId = 'passo-' + botao.dataset.proximo;
        const proximoElemento = document.getElementById(proximoId);

        // Troca a classe ativo entre os elementos
        passoAtual.classList.remove('ativo');
        proximoElemento.classList.add('ativo');
    });
});
