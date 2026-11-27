// Ano no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Elementos aparecem ao rolar a página
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visivel');
        observador.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.revelar').forEach((el) => observador.observe(el));

// Texto que troca no título
const papeis = ['C# / .NET', 'Angular', 'PostgreSQL', 'APIs e integrações'];
const alvo = document.getElementById('digitando');
const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (alvo && !semAnimacao) {
  let indice = 0;
  let letras = papeis[0].length;
  let apagando = true;
  setTimeout(function passo() {
    const palavra = papeis[indice];
    letras += apagando ? -1 : 1;
    alvo.textContent = palavra.slice(0, letras);
    let espera = apagando ? 45 : 90;
    if (!apagando && letras === palavra.length) {
      apagando = true;
      espera = 1800;
    } else if (apagando && letras === 0) {
      apagando = false;
      indice = (indice + 1) % papeis.length;
      espera = 300;
    }
    if (apagando && letras === 0) letras = 0;
    setTimeout(passo, espera);
  }, 2200);
}

// Abre o print clicado no visualizador
document.getElementById('visualizador').addEventListener('show.bs.modal', (evento) => {
  const botao = evento.relatedTarget;
  const img = document.getElementById('visualizador-img');
  img.src = botao.dataset.img;
  img.alt = botao.dataset.legenda;
  document.getElementById('visualizador-legenda').textContent = botao.dataset.legenda;
});

// Fecha o menu no celular ao escolher uma seção
document.querySelectorAll('#menu .nav-link').forEach((link) =>
  link.addEventListener('click', () => {
    const menu = document.getElementById('menu');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  })
);

// Destaca no menu a seção visível
const links = [...document.querySelectorAll('#menu .nav-link')];
const secoes = links.map((l) => document.querySelector(l.getAttribute('href')));
window.addEventListener(
  'scroll',
  () => {
    const y = window.scrollY + 120;
    let atual = -1;
    secoes.forEach((s, i) => {
      if (s && s.offsetTop <= y) atual = i;
    });
    links.forEach((l, i) => l.classList.toggle('ativo', i === atual));
  },
  { passive: true }
);
