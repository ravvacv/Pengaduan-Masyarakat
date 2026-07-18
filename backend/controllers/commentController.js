import { db } from "../config/db.js";

// CREATE
export const addComment = (req, res) => {
  const { message, laporan_id } = req.body;

  db.query(
    "INSERT INTO comments (message, user_id, laporan_id) VALUES (?, ?, ?)",
    [message, req.user.id, laporan_id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("Comment added");
    }
  );
};

// READ (FILTER)
export const getComments = (req, res) => {
  const { laporan_id } = req.query;

  db.query(
    "SELECT * FROM comments WHERE laporan_id = ?",
    [laporan_id],
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
};

// UPDATE
export const updateComment = (
  req,
  res
) => {
  const { id } = req.params;

  const { message } = req.body;

  // SUPER ADMIN bebas
  if (
    req.user.role ===
    "super_admin"
  ) {
    db.query(
      "UPDATE comments SET message=? WHERE id=?",
      [message, id],
      (err) => {

        if (err)
          return res
            .status(500)
            .json(err);

        return res.json(
          "Updated by super admin"
        );
      }
    );
  }

  // USER + ADMIN → komentar sendiri
  else {
    db.query(
      "UPDATE comments SET message=? WHERE id=? AND user_id=?",
      [
        message,
        id,
        req.user.id,
      ],
      (err, result) => {

        if (err)
          return res
            .status(500)
            .json(err);

        if (
          result.affectedRows === 0
        ) {
          return res
            .status(403)
            .json(
              "Bukan komentar kamu"
            );
        }

        res.json("Updated");
      }
    );
  }
};

// DELETE
export const deleteComment = (
  req,
  res
) => {
  const { id } = req.params;

  // SUPER ADMIN bebas
  if (
    req.user.role ===
    "super_admin"
  ) {
    db.query(
      "DELETE FROM comments WHERE id=?",
      [id],
      (err) => {

        if (err)
          return res
            .status(500)
            .json(err);

        return res.json(
          "Deleted by super admin"
        );
      }
    );
  }

  // USER + ADMIN → hanya milik sendiri
  else {
    db.query(
      "DELETE FROM comments WHERE id=? AND user_id=?",
      [id, req.user.id],
      (err, result) => {

        if (err)
          return res
            .status(500)
            .json(err);

        if (
          result.affectedRows === 0
        ) {
          return res
            .status(403)
            .json(
              "Bukan komentar kamu"
            );
        }

        res.json("Deleted");
      }
    );
  }
};