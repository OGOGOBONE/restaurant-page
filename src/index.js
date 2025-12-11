import { home } from "./home.js";
import { menu } from "./menu.js";
import { about } from "./about.js";

const cont = document.getElementById("content");
const buttons = document.querySelectorAll("button");
buttons.forEach(item => item.addEventListener("click", () => {
    switch (item.textContent) {
        case "Home":
            cont.textContent = home.text;
            break;
        case "Menu":
            cont.textContent = menu.text;
            break;
        case "About":
            cont.textContent = about.text;
            break;
    };
}));