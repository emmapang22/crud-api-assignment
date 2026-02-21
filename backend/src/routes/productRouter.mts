import express from "express";

export const productRouter = express.Router();

productRouter.get("/", async (_, res) => {
  try {
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
});
