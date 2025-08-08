document.getElementById("button").addEventListener("click", () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const soma = num1 + num2;
  
    document.getElementById("resultado").textContent =
      `Este foi o seu resultado final: ${soma}`;
  });
  
  document.getElementById("reset").addEventListener("click", () => {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultado").textContent =
      "Este foi o seu resultado final:";
  });