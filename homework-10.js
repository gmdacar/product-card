import { productsContent } from "./card_content.js";

let count;
function countCard() {
  count = prompt("Сколько карточек отобразить? От 1 до 5");
  if (count < 1 || count > 5) {
    countCard();
    return true;
  }
}
countCard();

const ProductTemplate = document.getElementById("product-template");
const ProductList = document.querySelector(".products");

function renderCard(card) {
  const productClone = ProductTemplate.content.cloneNode(true);
  productClone.querySelector(".card_image").src = card.imgSrc;
  productClone.querySelector(".card_image").alt = card.imgAlt;
  productClone.querySelector(".card_name").textContent = card.name;
  productClone.querySelector(".card_description").textContent =
    card.description;
  const compounds = productClone.querySelectorAll(".compound_list li");

  card.compound.forEach((element, index) => {
    compounds[index].textContent = element;
  });
  productClone.querySelector(".price_value").textContent = card.price;

  ProductList.appendChild(productClone);
  console.log(productClone);
}

for (let i = 0; i < count; i++) {
  const card = productsContent[i];
  renderCard(card);
}

const ProductsArray = productsContent.reduce(function (array, card) {
  return { ...array, [card.name]: card.description };
}, {});
