// --- Elementos do Login ---
const usuario = document.getElementById('usuario');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const btnEntrar = document.getElementById('btn-entrar');
const olhinho = document.getElementById('olhinho');
const mensagemErro = document.getElementById('mensagem-erro');

// --- Elementos do Cadastro ---
const cadUsuario = document.getElementById('cad-usuario');
const cadEmail = document.getElementById('cad-email');
const cadSenha = document.getElementById('cad-senha');
const cadMensagem = document.getElementById('cad-mensagem');
const btnCadastrar = document.getElementById('btn-cadastrar');

// --- Troca de cards ---
const cardLogin = document.getElementById('card-login');
const cardCadastro = document.getElementById('card-cadastro');
const btnIrCadastro = document.getElementById('btn-ir-cadastro');
const btnVoltarLogin = document.getElementById('btn-voltar-login');

btnIrCadastro.addEventListener('click', function() {
    cardLogin.style.display = 'none';
    cardCadastro.style.display = 'block';
});

btnVoltarLogin.addEventListener('click', function() {
    cardCadastro.style.display = 'none';
    cardLogin.style.display = 'block';
});

// --- Mostrar/ocultar senha ---
olhinho.addEventListener('click', function() {
    if (senha.type === 'password') {
        senha.type = 'text';
        olhinho.textContent = '🙈';
    } else {
        senha.type = 'password';
        olhinho.textContent = '👁';
    }
});

// --- LOGIN ---
btnEntrar.addEventListener('click', function() {
    const nomeValor = usuario.value.trim();
    const emailValor = email.value.trim();
    const senhaValor = senha.value.trim();

    if (nomeValor === '' || emailValor === '' || senhaValor === '') {
        mensagemErro.textContent = 'Preencha todos os campos!';
        return;
    }
    if (!emailValor.includes('@')) {
        mensagemErro.textContent = 'Digite um e-mail válido!';
        return;
    }
    if (senhaValor.length < 6) {
        mensagemErro.textContent = 'A senha precisa ter pelo menos 6 caracteres!';
        return;
    }

    mensagemErro.textContent = '';
    btnEntrar.textContent = 'Entrando...';
    btnEntrar.disabled = true;

    fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: nomeValor,
            email: emailValor,
            password: senhaValor
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert('✅ ' + data.message);
        } else {
            mensagemErro.textContent = data.message;
        }
    })
    .catch(() => {
        mensagemErro.textContent = 'Erro ao conectar com o servidor.';
    })
    .finally(() => {
        btnEntrar.textContent = 'Entrar';
        btnEntrar.disabled = false;
    });
});

// --- CADASTRO ---
btnCadastrar.addEventListener('click', function() {
    const nomeValor = cadUsuario.value.trim();
    const emailValor = cadEmail.value.trim();
    const senhaValor = cadSenha.value.trim();

    if (nomeValor === '' || emailValor === '' || senhaValor === '') {
        cadMensagem.textContent = 'Preencha todos os campos!';
        return;
    }
    if (!emailValor.includes('@')) {
        cadMensagem.textContent = 'Digite um e-mail válido!';
        return;
    }
    if (senhaValor.length < 6) {
        cadMensagem.textContent = 'A senha precisa ter pelo menos 6 caracteres!';
        return;
    }

    cadMensagem.textContent = '';
    btnCadastrar.textContent = 'Cadastrando...';
    btnCadastrar.disabled = true;

    fetch('http://localhost:8080/api/auth/cadastro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: nomeValor,
            email: emailValor,
            password: senhaValor
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert('✅ ' + data.message);
            // Volta para o login automaticamente
            cardCadastro.style.display = 'none';
            cardLogin.style.display = 'block';
        } else {
            cadMensagem.textContent = data.message;
        }
    })
    .catch(() => {
        cadMensagem.textContent = 'Erro ao conectar com o servidor.';
    })
    .finally(() => {
        btnCadastrar.textContent = 'Cadastrar';
        btnCadastrar.disabled = false;
    });
});