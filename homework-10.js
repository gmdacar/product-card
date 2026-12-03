import { productsContent } from "./card_content.js";

const ProductTemplate = document.getElementById("product-template");
const ProductList = document.getElementsByClassName("products");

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

  console.log(productClone);
});
