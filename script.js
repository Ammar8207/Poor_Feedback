let count = 0;
const btn = document.getElementById("actionBtn");
const status = document.getElementById("status");

const successMessages = [
    "Done.",
    "Still working.",
    "Almost."
];

function hoverIn() {
    btn.style.backgroundColor = "#e0e0e0";
}

function hoverOut() {
    btn.style.backgroundColor = "";
}

function performAction() {

    count++;

    btn.style.transform = "scale(0.98)";
    setTimeout(() => btn.style.transform = "", 120);

    if (count > 2) {

        btn.disabled = true;
        status.className = "status warn";
        status.textContent = "...";

    }
    else {

        status.className = "status ok";
        status.textContent = successMessages[count - 1];

    }
}

btn.addEventListener("mouseover", hoverIn);
btn.addEventListener("mouseout", hoverOut);
btn.addEventListener("click", performAction);