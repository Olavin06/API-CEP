const inputCep = document.getElementById("cep");
const botaoChamar = document.getElementById("btnChamar");
const resultado = document.getElementById("resultado");

botaoChamar.addEventListener("click", () => {
    const cep = inputCep.value;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(data => {
            resultado.textContent = JSON.stringify(data, null, 2);
        })
})