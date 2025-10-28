//class contato

document.addEventListener("DOMContentLoaded", () => {

    const buttonSubmit = document.querySelector('.button-submit');
    const checkTerms = document.querySelector('.check-termos');
    const checkNotifys = document.querySelector('.check-notificacoes');

    buttonSubmit.disabled = true;

    function validButton() {
        if (checkNotifys.checked && checkTerms.checked) {
            buttonSubmit.disabled = false;
        } else {
            buttonSubmit.disabled = true;
        }

    }

    checkNotifys.addEventListener('change', validButton);
    checkTerms.addEventListener('change', validButton);
},);



class contato {

    constructor(nome, sobrenome, email, cpf, telefone, contato) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.contato = contato;
    }

}

function Post(form, event) {

    event.preventDefault();

    let data = new contato(form.elements.namedItem("nome").value,
        form.elements.namedItem("sobrenome").value,
        form.elements.namedItem("email").value,
        form.elements.namedItem("cpf").value,
        form.elements.namedItem("telefone").value,
        form.elements.namedItem("contato").value);


    Enviar(data);
    ClearInput(form);
}

function Enviar(data) {

    console.log(data)

    if (data.nome != "") {
        alert('Obrigado sr(a) ' + data.nome + ' os seus dados foram encaminhados com sucesso');
    }

}


function ClearInput(form) {
    form.reset();
}