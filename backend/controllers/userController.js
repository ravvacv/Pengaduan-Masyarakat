import { db } from "../config/db.js";
import bcrypt from "bcrypt";

export const createUser = (req, res) => {
  const { name, email, password, role } = req.body;

  const hash = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hash, role],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("User created");
    }
  );
};

export const getUsers = (req, res) => {
  db.query("SELECT id, name, email, role FROM users", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

export const deleteLaporan = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM laporan WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json("Laporan deleted");
  });
};

export const updateUser = (req, res) => {
  const { id } = req.params;
  const { name, role } = req.body;

  db.query(
    "UPDATE users SET name = ?, role = ? WHERE id = ?",
    [name, role, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("User updated");
    }
  );
};

export const deleteUser = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM users WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json("User deleted");
  });
};