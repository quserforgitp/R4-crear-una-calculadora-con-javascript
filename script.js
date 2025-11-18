(() => {
  const display = document.getElementById("display");
  const buttons = document.querySelector(".buttons");

  const operators = ["+", "-", "*", "/", "."];
  let equalsLastPressed = false;

  buttons.addEventListener("click", (event) => {
    const target = event.target;
    if (!target.classList.contains("calculator-btn")) return;

    const pressedValue = target.getAttribute("data-value");
    const current = display.value;

    if (pressedValue === "=" && current === "") {
      return;
    }
    
    // Limitar longitud a 15 caracteres
    if (current.length >= 15) {
      return;
    }

    // Si muestra error, reset
    if (current === "Error") display.value = "";

    const last = current.slice(-1);

    // Después de "=", solo limpiar si viene número, no si viene operador
    if (equalsLastPressed) {
      if (!operators.includes(pressedValue)) {
        display.value = "";
      }
      equalsLastPressed = false;
    }

    // Botón limpiar
    if (pressedValue === "clear") {
      display.value = "";
      return;
    }

    // No permitir operadores consecutivos
    if (operators.includes(pressedValue) && operators.includes(last)) {
      return;
    }

    // Evaluar expresión
    if (pressedValue === "=") {
      try {
        const result = eval(current);
        display.value = Number(result.toFixed(2));
        equalsLastPressed = true;
      } catch {
        display.value = "Error";
      }
      return;
    }

    // Escribir en pantalla
    display.value += pressedValue;
  });
})();
