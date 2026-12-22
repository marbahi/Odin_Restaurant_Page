import "./styles.css";

const content = document.querySelector("#content");

const poin = [{
    heading3 : "Authentic Spices",
    paragraph : "Hand-selected herbs and traditional Nusantara spices blended fresh in our kitchen."
},{
    heading3 : "Cooked Fresh Daily",
    paragraph : "Every dish is prepared to order using quality ingredients with zero shortcuts."
},{
    heading3 : "Warm Hospitality",
    paragraph : "A welcoming space designed for family gatherings, celebrations, and everyday comfort."
}]

function createAbout() {
    // Stories Section
    const h1El = document.createElement("h1");
    h1El.textContent = "Our Stories";
    content.appendChild(h1El);

    const storiesDiv = document.createElement("div");
    storiesDiv.classList.add("storiesGroup");

    const pEl1 = document.createElement("p");
    const pEl2 = document.createElement("p");

    pEl1.classList.add("top");
    pEl2.classList.add("below");

    pEl1.textContent = "Founded with a deep love for Indonesian culinary heritage, OdinCook's brings authentic archipelago flavors to your table. From slow-simmered Rendang to comforting bowls of Bubur Ayam, every dish is crafted from time-honored family recipes passed down through generations.";
    pEl2.textContent = "We believe great food is more than just a meal—it is a story of culture, warmth, and togetherness. By pairing traditional cooking techniques with fresh, locally sourced ingredients, we create unforgettable dining moments for every guest.";

    storiesDiv.appendChild(pEl1);
    storiesDiv.appendChild(pEl2);

    content.appendChild(storiesDiv);

    // Philosophy Section
    const poinDiv = document.createElement("div");
    poinDiv.classList.add("poinGroup");
    content.appendChild(poinDiv);

    poin.forEach(poinData => {
        const card = createAboutCard(poinData);
        poinDiv.appendChild(card);
    });
}

function createAboutCard(poinData) {
    const poinCard = document.createElement("div");
    poinCard.classList.add("Poin");

    const h3El = document.createElement("h3");
    const pEl = document.createElement("p");

    h3El.textContent = poinData.heading3;
    pEl.textContent = poinData.paragraph;

    poinCard.appendChild(h3El);
    poinCard.appendChild(pEl);

    return poinCard;
}

export const AboutContent = createAbout();