import express from "express";
import type { Request, Response } from "express";
import Item from "../models/Item.js";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const newItem = new Item({
      name: req.body.name,
      description: req.body.description,
    });

    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: "Bad Request", error });
  }
});

export default router;
