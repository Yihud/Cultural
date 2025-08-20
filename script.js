document.addEventListener('DOMContentLoaded', function () {
  const botaoAcessibilidade = document.getElementById('botao-acessibilidade');
  const opcoes = document.getElementById('opcoes-acessibilidade');
  const btnAumentar = document.getElementById('aumentar-fonte');
  const btnDiminuir = document.getElementById('diminuir-fonte');
  const btnContraste = document.getElementById('alterna-contraste');

  let tamanhoFonte = 1;

  botaoAcessibilidade.addEventListener('click', () => {
    opcoes.classList.toggle('apresenta-lista');
  });

  btnAumentar.addEventListener('click', () => {
    tamanhoFonte += 0.1;
    document.body.style.fontSize = `${tamanhoFonte}rem`;
  });

  btnDiminuir.addEventListener('click', () => {
    tamanhoFonte -= 0.1;
    document.body.style.fontSize = `${tamanhoFonte}rem`;
  });

  btnContraste.addEventListener('click', () => {
    document.body.classList.toggle('alto-contraste');
  });

  // ScrollReveal seções
  ScrollReveal().reveal('#sobre', { delay: 300 });
  ScrollReveal().reveal('#principais-nomes', { delay: 300 });
});
