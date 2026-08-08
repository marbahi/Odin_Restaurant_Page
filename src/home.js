import "./styles.css";
// <div id="hero-section">
//     <button type="button">Made With Love</button>
//     <h1>Experience the <br> Language of <em>Taste</em></h1>
//     <p>Where culinary artistry meets unforgettable moments</p>
// </div>
// <div id="cta-button">
//     <button type="button" class="contact">Reserve a Table</button>
//     <button type="button" class="menu">View Menu</button>
// </div>
// <div id="performance-cards">
//     <div class="card year">
//         <h3>10+</h3>
//         <p>Years of Excellence</p>
//     </div>
//     <div class="card dishes">
//         <h3>50+</h3>
//         <p>Siganture Dishes</p>
//     </div>
//     <div class="card ingridient">
//         <h3>100%</h3>
//         <p>Fresh Ingredients</p>
//     </div>
// </div>

const content = document.querySelector("#content");

function createHome() {
    // Hero Section
    const heros = document.createElement("div");
    heros.classList.add("hero-section");

    const buttonEl = document.createElement("button");
    const h1El1 = document.createElement("h1");
    const brEl = document.createElement("br");
    const h1El2 = document.createElement("h1");
    const emEl = document.createElement("em");
    const pEl = document.createElement("p");

    h1El1.classList.add("above");
    h1El2.classList.add("below");
    
    buttonEl.textContent = "Made with Love";
    h1El1.textContent = "Experience the";
    h1El2.textContent = "Language of ";
    emEl.textContent = "Taste";
    pEl.textContent = "Where culinary artistry meets unforgettable moments";

    h1El2.appendChild(emEl);
    h1El1.appendChild(brEl);
    heros.appendChild(buttonEl);
    heros.appendChild(h1El1);
    heros.appendChild(h1El2);
    heros.appendChild(pEl);

    // CTA Section
    const ctas = document.createElement("div");
    ctas.classList.add("cta-button");

    const contactBtn = document.createElement("button");
    const menuBtn = document.createElement("button");
    contactBtn.classList.add("contact");
    menuBtn.classList.add("menu");

    contactBtn.textContent = "Reserve a Table";
    menuBtn.textContent = "View Menu";

    ctas.appendChild(contactBtn);
    ctas.appendChild(menuBtn);

    // Performance Section
    const performances = document.createElement("div");
    performances.classList.add("performance-cards");

    const yearCard = document.createElement("div");
    const dishesCard = document.createElement("div");
    const ingridientCard = document.createElement("div");
    yearCard.classList.add("card");
    dishesCard.classList.add("card");
    ingridientCard.classList.add("card");
    yearCard.classList.add("year");
    dishesCard.classList.add("dishes");
    ingridientCard.classList.add("ingridient");

    const h3El1 = document.createElement("h3");
    const h3El2 = document.createElement("h3");
    const h3El3 = document.createElement("h3");

    h3El1.textContent = "10+";
    h3El2.textContent = "50+";
    h3El3.textContent = "100%";

    const pEl1 = document.createElement("p");
    const pEl2 = document.createElement("p");
    const pEl3 = document.createElement("p");

    pEl1.textContent = "Years of Excellence";
    pEl2.textContent = "Siganture Dishes";
    pEl3.textContent = "Fresh Ingredients";

    yearCard.appendChild(h3El1);
    yearCard.appendChild(pEl1);
    dishesCard.appendChild(h3El2);
    dishesCard.appendChild(pEl2);
    ingridientCard.appendChild(h3El3);
    ingridientCard.appendChild(pEl3);

    performances.appendChild(yearCard);
    performances.appendChild(dishesCard);
    performances.appendChild(ingridientCard);

    // For the div content
    content.appendChild(heros);
    content.appendChild(ctas);
    content.appendChild(performances);
}

export const HomeContent = createHome();