import { productsContent } from "./card_content.js";

const ProductTemplate = document.getElementById("product-template");
const ProductList = document.getElementsByClassName("products");

productsContent.forEach((product) => {
  const productClone = ProductTemplate.content.cloneNode(true);
  productClone.querySelector(".card_image").src = product.imgSrc;
  console.log(productClone);
});
