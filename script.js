let count = 0;

const result = document.getElementById("result");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const message = document.getElementById("message");

function updateCounter() {
    result.textContent = count;

    if (count > 0) {
        result.style.backgroundColor = "yellow";
    } else if (count < 0) {
        result.style.backgroundColor = "green";
    } else {
        result.style.backgroundColor = "red";
    }

    plus.disabled = count === 10;
    minus.disabled = count === -10;

    if (count === 10 || count === -10) {
        message.textContent =
            "Вы достигли экстремального значения";
    } else {
        message.textContent = "";
    }
}

plus.addEventListener("click", function () {
    count++;
    updateCounter();
});

minus.addEventListener("click", function () {
    count--;
    updateCounter();
});

updateCounter();
