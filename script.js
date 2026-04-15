// Lista de projetos com Landing Page no meio
const projetos = [
  { 
    nome: "App de Adoção de animais", 
    descricao: "S.O.S PETS.", 
    link: "https://github.com/seuusuario/site-pessoal"
  },
  { 
    nome: "Controle de estoque", 
    descricao: "Para um controle facil rapido e eficiente.", 
    link: "https://github.com/seuusuario/landing-page"
  },
  { 
    nome: "Progama de Ponto eletronico", 
    descricao: "Para um controle preciso de entrada e saida.", 
    link: "https://github.com/seuusuario/calculadora-js"
  }
];

// Renderiza os projetos dinamicamente
const lista = document.getElementById("lista-projetos");
projetos.forEach(projeto => {
  const div = document.createElement("div");
  div.className = "projeto";
  div.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}" target="_blank" class="btn-github">Ver no GitHub</a>
  `;
  lista.appendChild(div);
});

// Alternância de tema claro/escuro
const botaoTema = document.getElementById("toggle-theme");
botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  botaoTema.textContent = document.body.classList.contains("dark-mode")
    ? "☀️ Modo Claro"
    : "🌙 Modo Escuro";
});

// Simula envio do formulário de contato
const form = document.getElementById("form-contato");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Mensagem enviada com sucesso!");
  form.reset();
});
