const buttonPrint = document.querySelector('[data-js-buttonprint]');
const buttonBackgroundColour = document.querySelector('[data-js-buttonbackgroundcolour]');
buttonPrint.addEventListener("click", () => {
    console.log("Button is active");
});
buttonBackgroundColour.addEventListener("click", () => {
    if (buttonBackgroundColour.style.backgroundColor) {
        buttonBackgroundColour.style.backgroundColor = "";
    } else {
        buttonBackgroundColour.style.backgroundColor = "#dc22c6";
    }
});
