const btnTema = document.querySelector('#btn-tema');
const body = document.body;

const temaSalvo = localStorage.getItem('tema');
if (temaSalvo === 'dark') {
    body.classList.add('dark');
    btnTema.textContent = 'Modo Claro';
}

btnTema.addEventListener('click', () => {
    body.classList.toggle('dark');
    
    if (body.classList.contains('dark')) {
        localStorage.setItem('tema', 'dark');
        btnTema.textContent = 'Modo Claro';
    } else {
        localStorage.setItem('tema', 'light');
        btnTema.textContent = 'Modo Escuro';
    }
});

const form = document.querySelector('#form-contato');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    
    document.querySelectorAll('.error-msg').forEach(el => el.remove());

    const nome = document.querySelector('#nome');
    const email = document.querySelector('#email');
    let formValido = true;

    if (nome.value.trim().length < 3) {
        exibirErro(nome, 'O nome deve ter pelo menos 3 caracteres.');
        formValido = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        exibirErro(email, 'Insira um e-mail válido.');
        formValido = false;
    }

    if (formValido) {
        alert('Mensagem enviada com sucesso!');
        form.reset();
        atualizarContador();
    }
});

function exibirErro(elemento, mensagem) {
    const erro = document.createElement('span');
    erro.className = 'error-msg';
    erro.style.color = 'red';
    erro.style.fontSize = '0.8rem';
    erro.textContent = mensagem;
    elemento.after(erro);
}

const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('ativo'));
        card.classList.add('ativo');
    });
});

const textarea = document.querySelector('#mensagem');
const contador = document.querySelector('#contador-caracteres');
const limiteMax = 300;

textarea.addEventListener('input', atualizarContador);

function atualizarContador() {
    const qtd = textarea.value.length;
    contador.textContent = `${qtd} / ${limiteMax} caracteres`;

    if (qtd >= limiteMax) {
        contador.classList.add('limite-excedido');
        textarea.value = textarea.value.substring(0, limiteMax);
    } else {
        contador.classList.remove('limite-excedido');
    }
}