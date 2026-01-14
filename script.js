const codes = document.querySelectorAll(".code");

// Focus first input on load
codes[0].focus();

codes.forEach((code, index) => {
  code.addEventListener("input", (e) => {
    // Move forward when a digit is entered
    if (code.value && index < codes.length - 1) {
      codes[index + 1].focus();
    }
  });

  code.addEventListener("keydown", (e) => {
    if (e.key === "Backspace") {
      // If current input is empty, move back
      if (code.value === "" && index > 0) {
        codes[index - 1].focus();
        codes[index - 1].value = "";
      }
    }
  });
});


