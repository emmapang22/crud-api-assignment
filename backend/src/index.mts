import express, { json } from "express";
import { productRouter } from "./routes/productRouter.mjs";
import mongoose from "mongoose";
import { config } from "dotenv";
import cors from "cors";
import { customerRouter } from "./routes/customerRouter.mjs";
import { orderRouter } from "./routes/orderRouter.mjs";
import { orderItemRouter } from "./routes/orderItemRouter.mjs";

config();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URI || "";

if (MONGO_URL === "") {
  throw Error("No valid mongo url is in .env");
}

const app = express();

app.use(json());

app.use(cors({ origin: "http://localhost:5173" }));

app.use("/products", productRouter);
app.use("/customers", customerRouter);
app.use("/orders", orderRouter);
app.use("/orderitem", orderItemRouter);

app.listen(PORT, async (error) => {
  if (error) {
    console.error("An error has occurred:", error);
  }

  try {
    await mongoose.connect(MONGO_URL);
  } catch (error) {
    console.error(error);
  }

  console.log("API is running on port:" + PORT);
});
