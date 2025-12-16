

window.onload = () => {
    alert("Bem-vindo ao site de notícias de futebol!");

    // Manipular envio do formulário de contato
    document.getElementById('contatoForm').onsubmit = function(e) {
        e.preventDefault();
        alert("Mensagem enviada! Em breve entraremos em contato.");
        this.reset();
    };

    // Lista de comentários
    const listaComentarios = document.getElementById('lista-comentarios');

    // Manipular envio do formulário de comentários
    document.getElementById('comentarioForm').onsubmit = function(e) {
        e.preventDefault();

        const nome = document.getElementById('nomeComentario').value;
        const comentario = document.getElementById('comentario').value;

        // Criar elemento de comentário
        const divComentario = document.createElement('div');
        divComentario.className = 'comment';

        divComentario.innerHTML = `
            <strong>${nome}</strong>
            <p>${comentario}</p>
        `;

        listaComentarios.appendChild(divComentario);

        // Limpar formulário
        this.reset();
    };
};
