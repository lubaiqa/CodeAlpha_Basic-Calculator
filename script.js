const inputDisplay = document.getElementById("input-display");
const outputDisplay = document.getElementById("output-display");
const buttons = document.querySelectorAll(".btn");
const displayBox = document.querySelector(".display");

let input = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        // AC (clear all)
        if (button.id === "all-clear") {
            input = "";
            inputDisplay.textContent = "0";
            outputDisplay.textContent = "0";
            displayBox.classList.remove("show-result");
        }

        // Backspace (remove one char)
        else if (button.id === "backspace") {
            input = input.slice(0, -1);
            inputDisplay.textContent = input || "0";
        }

        // Percent
        else if (button.id === "percent") {
            try {
                let result = eval(input) / 100;
                outputDisplay.textContent = result;
            } catch {
                outputDisplay.textContent = "Error";
            }
        }

        // Equals (=)
        else if (button.id === "equals") {
            try {
                let result = eval(input);
                inputDisplay.textContent = input;
                outputDisplay.textContent = result;

                displayBox.classList.add("show-result");

                input = result.toString();
            } catch {
                outputDisplay.textContent = "Error";
            }
        }

        // Dot
        else if (button.id === "dot") {
            input += ".";
            inputDisplay.textContent = input;
            displayBox.classList.remove("show-result");
        }

        else {
            input += value || button.textContent;
            inputDisplay.textContent = input;

            displayBox.classList.remove("show-result");
        }
    });
});
