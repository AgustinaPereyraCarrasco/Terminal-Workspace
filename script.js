const input = document.getElementById("inputText");
const output = document.getElementById("output");

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();

    const userInput = input.value.trim();

    if (userInput === "") return;

    // ----- Línea del usuario -----
    const userLine = document.createElement("div");
    userLine.classList.add("user-line");
    userLine.textContent = "> " + userInput;
    output.appendChild(userLine);

    // ----- Respuesta -----
    if (userInput === "help") {
      const response = document.createElement("div");
      response.classList.add("response-line");
      response.textContent = "cd --> Change Directory: cd *directory name*";
      output.appendChild(response);
    } else {
      const response = document.createElement("div");
      response.classList.add("response-line");
      response.textContent = "Comando no reconocido";
      output.appendChild(response);
    }

    // Limpiar input
    input.value = "";

    // Scroll automático hacia abajo
    output.scrollTop = output.scrollHeight;
  }
});
