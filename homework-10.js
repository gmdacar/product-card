import { productsContent } from "./card_content.js";

const ProductTemplate = document.getElementById("product-template");
const ProductList = document.getElementsByClassName("products");

productsContent.forEach((product) => {
  const productClone = ProductTemplate.content.cloneNode(true);
  productClone.querySelector(".card_image").src = product.imgSrc;
  productClone.querySelector(".card_image").alt = product.imgAlt;
  productClone.querySelector(".card_name").textContent = product.name;
  productClone.querySelector(".card_description").textContent =
    product.description;
  const compounds = productClone.querySelector(".compound_list").querySelectorAll

  for (let compound of compounds):
    



  
  console.log(productClone);
});
