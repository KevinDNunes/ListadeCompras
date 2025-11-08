// Seleciona os elementos principais
const addButton = document.getElementById("addButton")
const itemInput = document.getElementById("itemInput")
const lista = document.querySelector(".list")
const alerta = document.querySelector(".alerta")
const botaoFechar = document.getElementById("fechar")

// Função para criar um novo item da lista
function adicionarItem() {
  const texto = itemInput.value.trim()

  if (texto === "") return // impede adicionar item vazio

  // Cria o <li>
  const li = document.createElement("li")
  li.classList.add("order")

  // Cria a div esquerda (checkbox + texto)
  const divLeft = document.createElement("div")
  divLeft.classList.add("left")

  const checkbox = document.createElement("input")
  checkbox.type = "checkbox"

  const span = document.createElement("span")
  span.textContent = texto

  // Adiciona checkbox e texto dentro da div
  divLeft.appendChild(checkbox)
  divLeft.appendChild(span)

  // Cria o ícone da lixeira
  const img = document.createElement("img")
  img.src = "./assets/icons/lixo.svg"
  img.alt = "Excluir"

  // Adiciona evento para remover o item ao clicar na lixeira
  img.addEventListener("click", () => {
    li.remove()
    mostrarAlerta()
  })

  // Monta o item final
  li.appendChild(divLeft)
  li.appendChild(img)

  // Adiciona o item à lista
  lista.appendChild(li)

  // Limpa o input
  itemInput.value = ""
}

// Função para mostrar o alerta
function mostrarAlerta() {
  alerta.classList.add("ativo")

  // Fecha automaticamente após 2 segundos
  setTimeout(() => {
    alerta.classList.remove("ativo")
  }, 5000)
}

// Botão para fechar alerta manualmente
botaoFechar.addEventListener("click", () => {
  alerta.classList.remove("ativo")
})

// Adiciona o item ao clicar no botão
addButton.addEventListener("click", adicionarItem)

// Também permite adicionar apertando Enter
itemInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    adicionarItem()
  }
})
