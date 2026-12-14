const cabecalho = document.querySelector('.cabecalho');
const btnHamburguer = document.querySelector('.hamburger-btn');
const linksMenu = document.querySelectorAll('.nav-link');

function alternarMenu(forcarFechar = false) {
    const estaAberto = forcarFechar
        ? false
        : !cabecalho.classList.contains('menu-aberto');

    cabecalho.classList.toggle('menu-aberto', estaAberto);
    btnHamburguer.setAttribute('aria-expanded', estaAberto);
    btnHamburguer.setAttribute('aria-label', estaAberto ? 'Fechar menu' : 'Abrir menu');
}

btnHamburguer.addEventListener('click', (e) => {
    e.stopPropagation();
    alternarMenu();
});

linksMenu.forEach((link) => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');

        if (href && href.startsWith('#')) {
            e.preventDefault();
            alternarMenu(true);

            if (href === '#inicio') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            const destino = document.querySelector(href);
            if (destino) {
                const alturaHeader = document.querySelector('.container-header').offsetHeight;
                const posicao = destino.getBoundingClientRect().top + window.scrollY - alturaHeader - 12;

                window.scrollTo({
                    top: Math.max(0, posicao),
                    behavior: 'smooth'
                });
            }
        } else {
            alternarMenu(true);
        }
    });
});

document.addEventListener('click', (e) => {
    if (!cabecalho.contains(e.target) && cabecalho.classList.contains('menu-aberto')) {
        alternarMenu(true);
    }
});