import { productsContent } from "./card_content.js";

const ProductTemplate = document.getElementById("product-template");
const ProductList = document.querySelector(".products");

productsContent.forEach((card) => {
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
});

const ProductsArray = productsContent.reduce(function (array, card) {
  return [...array, card];
});
