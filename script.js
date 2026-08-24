/* ============================================================
   Portfólio Pessoal - Natanael da Paz Machado
   Arquivo de interações (JavaScript puro, sem frameworks)
   Funcionalidades:
     1. Tema claro/escuro
     2. Menu responsivo (hambúrguer)
     3. Validação do formulário de contato
     4. Simulação de envio + modal de confirmação
     5. Ano automático no rodapé
   ============================================================ */

/* Espera todo o HTML ser carregado antes de rodar o script */
document.addEventListener('DOMContentLoaded', function () {

    /* ========================================================
       1. TROCA DE TEMA (claro / escuro)
       ======================================================== */
    var btnTema = document.getElementById('btnTema');
    var iconeTema = document.getElementById('iconeTema');

    btnTema.addEventListener('click', function () {
        // Adiciona ou remove a classe 'tema-claro' do body
        document.body.classList.toggle('tema-claro');

        // Troca o ícone: sol (claro) ou lua (escuro)
        if (document.body.classList.contains('tema-claro')) {
            iconeTema.textContent = '☀️';
        } else {
            iconeTema.textContent = '🌙';
        }
    });

    /* ========================================================
       2. MENU RESPONSIVO (botão hambúrguer no celular)
       ======================================================== */
    var btnMenu = document.getElementById('btnMenu');
    var menu = document.getElementById('menu');

    btnMenu.addEventListener('click', function () {
        menu.classList.toggle('aberto'); // mostra/esconde o menu
        // Atualiza acessibilidade (informa se está aberto)
        var aberto = menu.classList.contains('aberto');
        btnMenu.setAttribute('aria-expanded', aberto);
    });

    // Fecha o menu ao clicar em qualquer link (útil no celular)
    var linksMenu = document.querySelectorAll('.link-menu');
    linksMenu.forEach(function (link) {
        link.addEventListener('click', function () {
            menu.classList.remove('aberto');
            btnMenu.setAttribute('aria-expanded', 'false');
        });
    });

    /* ========================================================
       3. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
       ======================================================== */
    var form = document.getElementById('formContato');

    // Campos do formulário
    var nome = document.getElementById('nome');
    var email = document.getElementById('email');
    var mensagem = document.getElementById('mensagem');

    // Elementos onde as mensagens de erro aparecem
    var erroNome = document.getElementById('erroNome');
    var erroEmail = document.getElementById('erroEmail');
    var erroMensagem = document.getElementById('erroMensagem');

    /* Função que verifica se o e-mail tem um formato válido
       (algo@algo.algo) usando uma expressão regular */
    function emailValido(valor) {
        var padrao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return padrao.test(valor);
    }

    /* Função auxiliar: marca um campo como inválido e mostra a mensagem */
    function mostrarErro(campo, elementoErro, texto) {
        campo.classList.add('invalido');
        elementoErro.textContent = texto;
    }

    /* Função auxiliar: limpa o erro de um campo */
    function limparErro(campo, elementoErro) {
        campo.classList.remove('invalido');
        elementoErro.textContent = '';
    }

    /* Ao enviar o formulário */
    form.addEventListener('submit', function (evento) {
        evento.preventDefault(); // impede o recarregamento da página

        var valido = true;

        // --- Valida o campo NOME ---
        if (nome.value.trim() === '') {
            mostrarErro(nome, erroNome, 'Por favor, informe seu nome.');
            valido = false;
        } else {
            limparErro(nome, erroNome);
        }

        // --- Valida o campo E-MAIL ---
        if (email.value.trim() === '') {
            mostrarErro(email, erroEmail, 'Por favor, informe seu e-mail.');
            valido = false;
        } else if (!emailValido(email.value.trim())) {
            mostrarErro(email, erroEmail, 'Digite um e-mail válido (ex.: nome@dominio.com).');
            valido = false;
        } else {
            limparErro(email, erroEmail);
        }

        // --- Valida o campo MENSAGEM ---
        if (mensagem.value.trim() === '') {
            mostrarErro(mensagem, erroMensagem, 'Por favor, escreva uma mensagem.');
            valido = false;
        } else {
            limparErro(mensagem, erroMensagem);
        }

        /* ====================================================
           4. SIMULAÇÃO DE ENVIO (só ocorre se tudo for válido)
           ==================================================== */
        if (valido) {
            form.reset();          // limpa todos os campos
            abrirModal();          // mostra a confirmação
        }
    });

    /* ========================================================
       MODAL DE CONFIRMAÇÃO
       ======================================================== */
    var modal = document.getElementById('modal');
    var fecharModal = document.getElementById('fecharModal');

    function abrirModal() {
        modal.classList.add('ativo');
        modal.setAttribute('aria-hidden', 'false');
    }

    function fechar() {
        modal.classList.remove('ativo');
        modal.setAttribute('aria-hidden', 'true');
    }

    // Fecha ao clicar no botão "Fechar"
    fecharModal.addEventListener('click', fechar);

    // Fecha também ao clicar fora da caixa (no fundo escuro)
    modal.addEventListener('click', function (evento) {
        if (evento.target === modal) {
            fechar();
        }
    });

    /* ========================================================
       5. ANO AUTOMÁTICO NO RODAPÉ
       ======================================================== */
    document.getElementById('ano').textContent = new Date().getFullYear();

});
