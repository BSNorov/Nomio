const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");

const statusText = document.getElementById("status");
const widthText = document.getElementById("width");

function updateTrafficLight() {

    const width = window.innerWidth;

    widthText.textContent = "Ширина экрана: " + width + "px";

    red.classList.remove("active");
    yellow.classList.remove("active");
    green.classList.remove("active");

    if (width <= 500) {

        red.classList.add("active");

        statusText.textContent = "🔴 Стоп!";
        statusText.style.color = "red";

    } else if (width <= 900) {

        yellow.classList.add("active");

        statusText.textContent = "🟡 Приготовься!";
        statusText.style.color = "#997000";

    } else {

        green.classList.add("active");

        statusText.textContent = "🟢 Можно ехать!";
        statusText.style.color = "green";

    }
}

window.addEventListener("resize", updateTrafficLight);

updateTrafficLight();
