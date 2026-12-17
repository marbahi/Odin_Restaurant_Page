import rendangImg from "./Rendang.avif";
import nasiGorengImg from "./Nasi Goreng.avif";
import buburAyamImg from "./Bubur Ayam.avif";

const menus = [{
    picture : rendangImg,
    name : "Rendang",
    price : "Rp. 50.000"
},{
    picture : nasiGorengImg,
    name : "Nasi Goreng",
    price : "Rp. 30.000"
},{
    picture : buburAyamImg,
    name : "Bubur Ayam",
    price : "Rp. 25.000"
}]

function createMenu() {
    const content = document.querySelector("#content");
    
    const h1El = document.createElement("h1");
    h1El.textContent = "Our Menu";
    content.appendChild(h1El);

    const menuGroups = document.createElement("div");
    menuGroups.classList.add("menuGroups");
    content.appendChild(menuGroups);
    
    menus.forEach(menuData => {
        const card = createMenuCard(menuData);
        menuGroups.appendChild(card);
    })
}

function createMenuCard(menuData) {
    const cardFood = document.createElement("div");
    cardFood.classList.add("card", "food");

    const images = document.createElement("img");
    images.src = menuData.picture;
    images.alt = menuData.name;
    cardFood.appendChild(images);
    
    const Details = document.createElement("div");
    Details.classList.add("details");
    cardFood.appendChild(Details);

    const h3El = document.createElement("h3");
    h3El.classList.add("food", "name");
    h3El.textContent = menuData.name;
    Details.appendChild(h3El);
    
    const pEl = document.createElement("p");
    pEl.classList.add("food", "price");
    pEl.textContent = menuData.price;
    Details.appendChild(pEl);

    return cardFood;
}

export const MenuContent = createMenu();