const botao = document.getElementById("botao-tema");
const body = document.body;

botao.addEventListener("click", function() {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        botao.textContent = "☀️"; 
        body.style.backgroundColor = "#1e1e2e";
        body.style.color = "white";
    } else {
        botao.textContent = "🌙"; 
        body.style.backgroundColor = "rgb(147, 174, 206)";
        body.style.color = "black";
    }
});

