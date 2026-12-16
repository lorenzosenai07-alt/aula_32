const cadastrarUsuario = () => {

    const listaRecuperada = JSON.parse(localStorage.getItem("usuarios") || '[]');

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmarSenha').value;

    if (senha !== confirmarSenha) {
        alert("As senhas não são iguais!");
        return;
    }

    const novaLista = [...listaRecuperada,
        {
            nome: nome,
            email: email
        }
    ];

    localStorage.setItem("usuarios", JSON.stringify(novaLista));

    alert("Cadastro realizado com sucesso!");

    document.getElementById('formCadastro').reset();
};

document.getElementById('formCadastro').addEventListener('submit', (event) => {
    event.preventDefault();
    cadastrarUsuario();
});