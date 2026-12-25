import "./styles.css";

const content = document.querySelector("#content");

function createContact() {
    const h1El = document.createElement("h1");
    h1El.textContent = "Contact Us";
    content.appendChild(h1El);

    const pEl = document.createElement("p");
    pEl.textContent = "Have a question, special request, or planning a gathering? We would love to hear from you and save you a table.";
    content.appendChild(pEl);

    const infoGroup = document.createElement("div");
    infoGroup.classList.add("infoGroup");
    content.appendChild(infoGroup);

    const locCard = document.createElement("div");
    locCard.classList.add("info");
    locCard.classList.add("loc");
    infoGroup.appendChild(locCard);

    const h3El1 = document.createElement("h3");
    const pEl1 = document.createElement("p");

    h3El1.textContent = "Location";
    pEl1.textContent = "Jl. Nusantara Raya No. 48, Kebayoran Baru Jakarta Selatan 12160, Indonesia";

    locCard.appendChild(h3El1);
    locCard.appendChild(pEl1);

    const openCard = document.createElement("div");
    openCard.classList.add("info");
    openCard.classList.add("open");
    infoGroup.appendChild(openCard);

    const h3El2 = document.createElement("h3");
    const pEl2 = document.createElement("p");
    const pEl3 = document.createElement("p");

    h3El2.textContent = "Opening Hours";
    pEl2.textContent = "Monday – Friday: 10:00 AM – 10:00 PM"
    pEl3.textContent = "Saturday – Sunday: 09:00 AM – 11:00 PM"

    openCard.appendChild(h3El2);
    openCard.appendChild(pEl2);
    openCard.appendChild(pEl3);

    const reserveCard = document.createElement("div");
    reserveCard.classList.add("info");
    reserveCard.classList.add("reserve");
    infoGroup.appendChild(reserveCard);

    const h3El3 = document.createElement("h3");
    const pEl4 = document.createElement("p");
    const pEl5 = document.createElement("p");
    const pEl6 = document.createElement("p");

    h3El3.textContent = "Reservations & Inquiries";
    pEl4.textContent = "Phone: +62 21 5550 1234"
    pEl5.textContent = "Email: hello@odincooks.com"
    pEl6.textContent = "Instagram: @odincooks"

    reserveCard.appendChild(h3El3);
    reserveCard.appendChild(pEl4);
    reserveCard.appendChild(pEl5);
    reserveCard.appendChild(pEl6);
}

export const ContactContent = createContact();