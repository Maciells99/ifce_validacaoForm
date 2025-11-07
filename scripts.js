// Máscara automática de telefone
const foneInput = document.getElementById('fone');
foneInput.addEventListener('input', function (e) {
    let valor = e.target.value.replace(/\D/g, ''); // remove tudo que não for número

    if (valor.length > 11) valor = valor.slice(0, 11);

    if (valor.length > 6) {
        e.target.value = `(${valor.slice(0, 2)})${valor.slice(2, 7)}-${valor.slice(7)}`;
    } else if (valor.length > 2) {
        e.target.value = `(${valor.slice(0, 2)})${valor.slice(2)}`;
    } else {
        e.target.value = valor;
    }
});

// Validação do formulário
document.getElementById('meuFormulario').addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const fone = document.getElementById('fone').value.trim();
    const msg = document.getElementById('mensagem');

    msg.textContent = '';
    msg.style.color = 'red';

    if (!nome || !email || !fone) {
        msg.textContent = 'Por favor, preencha todos os campos.';
        return;
    }

    if (nome.length < 5 || nome.length > 40) {
        msg.textContent = 'O nome deve ter entre 5 e 40 caracteres.';
        return;
    }

    if (!email.includes('@')) {
        msg.textContent = 'E-mail inválido. Deve conter "@".';
        return;
    }

    const padraoFone = /^\(\d{2}\)\d{5}-\d{4}$/;
    if (!padraoFone.test(fone)) {
        msg.textContent = 'Telefone inválido. Use o formato (88)99999-9999.';
        return;
    }

    msg.style.color = 'green';
    msg.textContent = 'Formulário enviado com sucesso!';
})