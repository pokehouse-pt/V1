const ingredientesDisponiveis = [
  "Arroz", "Atum", "Salmão", "Abacate", "Cenoura",
  "Pepino", "Molho Shoyu", "Edamame", "Alga", "Gergelim"
];

const ingredientesCorretos = ["Arroz", "Salmão", "Abacate", "Molho Shoyu"];

const ingredienteList = document.getElementById("ingredient-list");
const bowl = document.getElementById("bowl");
const feedback = document.getElementById("feedback");

let selecionados = new Set();

ingredientesDisponiveis.forEach(nome => {
  const btn = document.createElement("div");
  btn.className = "ingredient";
  btn.textContent = nome;

  btn.onclick = () => {
    if (selecionados.has(nome)) {
      selecionados.delete(nome);
      btn.classList.remove("selected");
    } else {
      selecionados.add(nome);
      btn.classList.add("selected");
    }
    atualizarBowl();
  };

  ingredienteList.appendChild(btn);
});

function atualizarBowl() {
  bowl.innerHTML = "";
  [...selecionados].forEach(nome => {
    const item = document.createElement("div");
    item.className = "ingredient";
    item.textContent = nome;
    bowl.appendChild(item);
  });
}

document.getElementById("finalizar").onclick = () => {
  const acertos = [...selecionados].filter(i => ingredientesCorretos.includes(i)).length;
  const totalCorretos = ingredientesCorretos.length;

  if (acertos === totalCorretos && selecionados.size === totalCorretos) {
    feedback.textContent = "🥳 Parabéns! Sua bowl está perfeita!";
  } else {
    feedback.textContent = "😢 Ingredientes errados! Tente de novo!";
  }
};
