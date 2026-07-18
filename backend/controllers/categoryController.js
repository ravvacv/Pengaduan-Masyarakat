import { db } from "../config/db.js";

export const createCategory = (req, res) => {
  const { name } = req.body;

  if (!name) return res.status(400).json("Nama kategori wajib");

  db.query(
    "INSERT INTO categories (name) VALUES (?)",
    [name],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("Category dibuat");
    }
  );
};

export const getCategory = (req, res) => {
  db.query("SELECT * FROM categories", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};