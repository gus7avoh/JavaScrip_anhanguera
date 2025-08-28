const nome = document.querySelector("#nome");
const idade = document.querySelector("#idade");
const body = document.querySelector("body");

function verificar() {
    if (idade.value >= 18) {
        body.style.background = "lightgreen";
        nome.style.color = "blue";
    } else {
        body.style.background = "lightcoral";
        nome.style.color = "black";
    }
}

idade.addEventListener("input", () => {
    verificar();
});
