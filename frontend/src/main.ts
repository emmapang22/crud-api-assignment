import { getProducts } from "./services/productService";
import "./style.css";
import { createProductHtml } from "./utils/createProductHtml";

const products = await getProducts();

createProductHtml(products);
