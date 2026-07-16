// Número do WhatsApp
const numero = "5511949435494";

// Formulário
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const data = document.getElementById("data").value;
    const criancas = document.getElementById("criancas").value;
    const obs = document.getElementById("obs").value;

    if (nome === "" || telefone === "" || data === "") {

        alert("Preencha os campos obrigatórios!");

        return;
    }

    const mensagem =
`🎉 Olá, gostaria de solicitar um orçamento!

👤 Nome: ${nome}

📱 WhatsApp: ${telefone}

📅 Data do evento: ${data}

👧 Quantidade de crianças: ${criancas}

📝 Observações:
${obs}

Aguardo o retorno. 😊`;

    const url =
`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");

});

// Botão voltar ao topo
const botaoTopo = document.createElement("button");

botaoTopo.innerHTML = "⬆";
botaoTopo.classList.add("topo");

document.body.appendChild(botaoTopo);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        botaoTopo.style.display = "flex";

    } else {

        botaoTopo.style.display = "none";

    }

});

botaoTopo.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// Animação dos cards
const cards = document.querySelectorAll(".card");

const aparecer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("mostrar");

        }

    });

}, {
    threshold: 0.2
});

cards.forEach(card => {

    aparecer.observe(card);

});

// Menu ativo ao rolar
const secoes = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let atual = "";

    secoes.forEach(secao => {

        const topo = secao.offsetTop - 150;

        if (scrollY >= topo) {

            atual = secao.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("ativo");

        if (link.getAttribute("href") === "#" + atual) {

            link.classList.add("ativo");

        }

    });

});

// Efeito de confetes ao carregar
window.addEventListener("load", () => {

    for (let i = 0; i < 40; i++) {

        const confete = document.createElement("span");

        confete.classList.add("confete");

        confete.style.left = Math.random() * 100 + "%";

        confete.style.animationDelay = (Math.random() * 5) + "s";

        confete.style.animationDuration = (3 + Math.random() * 3) + "s";

        document.body.appendChild(confete);

    }

});