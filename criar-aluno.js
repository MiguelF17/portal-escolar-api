// Id da tag form
document.getElementById("formAluno").addEventListener('submit', function (e) {
    // Evita que a página dê refresh quando aperta o botão de enviar
    e.preventDefault()

    const novoAluno = {
        nome: document.getElementById("nomeAluno").value,
        email: document.getElementById("emailAluno").value
    }

    fetch("http://localhost:3000/alunos", {
        method: "POST",
        body: JSON.stringify(novoAluno),
        headers: { 'Content-Type': 'application/json' }
    }).then((response) => {
        if (!response.ok) {
            alert("Ocorreu um erro ao criar um aluno")
        } else {
            alert("Aluno criado com sucesso")
            e.target.reset() // Limpa o formulário
        }
    })
})