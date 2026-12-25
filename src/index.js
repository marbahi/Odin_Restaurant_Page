import "./styles.css";

// HomeContent;
import { HomeContent } from "./home.js";

// MenuContent
import { MenuContent } from "./menu.js";

// AboutContent
import { AboutContent } from "./about.js";

// ContactContent
import { ContactContent } from "./contact.js";

const content = document.querySelector("#content")
const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const aboutBtn = document.querySelector("#about-btn");
const contactBtn = document.querySelector("#contact-btn");

function switchTab(renderTab) {
    content.textContent = "";
    renderTab();
}

switchTab(HomeContent);

homeBtn.addEventListener("click", () => switchTab(HomeContent));
menuBtn.addEventListener("click", () => switchTab(MenuContent));
aboutBtn.addEventListener("click", () => switchTab(AboutContent));
contactBtn.addEventListener("click", () => switchTab(ContactContent));