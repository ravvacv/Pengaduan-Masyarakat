import { db } from "../config/db.js";

// CREATE
export const createLaporan = (req, res) => {
  const { title, description, category_id } = req.body;
  const image = req.file?.filename;

  db.query(
    "INSERT INTO laporan (title, description, image, user_id, category_id) VALUES (?, ?, ?, ?, ?)",
    [title, description, image, req.user.id, category_id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("Laporan dibuat");
    }
  );
};

// READ
export const getLaporan = (req, res) => {
  db.query("SELECT * FROM laporan", (err, data) => {
    res.json(data);
  });
};

export const getDetailLaporan = (req, res) => {
  const { id } = req.params;

  db.query(
  `SELECT 
  l.*, 
  u.name AS user_name,
  c.id AS comment_id,
  c.message,
  c.user_id AS comment_user_id,
  cu.name AS comment_user
  FROM laporan l
  LEFT JOIN users u ON l.user_id = u.id
  LEFT JOIN comments c ON l.id = c.laporan_id
  LEFT JOIN users cu ON c.user_id = cu.id
  WHERE l.id = ?`,
    [id],
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
};

// UPDATE (ONLY OWNER)
export const updateLaporan = (req, res) => {
  const { id } = req.params;

  const { status, status_message } =
    req.body;

  // cek laporan dulu
  db.query(
    "SELECT * FROM laporan WHERE id=?",
    [id],
    (err, data) => {

      if (err)
        return res.status(500).json(err);

      if (data.length === 0) {
        return res
          .status(404)
          .json("Laporan tidak ditemukan");
      }

      const laporan = data[0];

      // status udah dipilih
      if (
        laporan.status === "approved" ||
        laporan.status === "rejected"
      ) {
        return res.status(400).json(
          "Status sudah dipilih dan tidak bisa diubah lagi"
        );
      }

      db.query(
        "UPDATE laporan SET status=?, status_message=? WHERE id=?",
        [
          status,
          status_message,
          id,
        ],
        (err) => {

          if (err)
            return res
              .status(500)
              .json(err);

          res.json(
            "Status berhasil diupdate"
          );
        }
      );
    }
  );
};

export const deleteLaporan = (req, res) => {
  const { id } = req.params;

  // 🔥 ADMIN & SUPER ADMIN → bebas
  if (req.user.role === "admin" || req.user.role === "super_admin") {
    db.query("DELETE FROM laporan WHERE id = ?", [id], (err) => {
      if (err) return res.status(500).json(err);
      return res.json("Deleted by admin");
    });
  }
  // 🔥 USER → hanya milik sendiri
  else {
    db.query(
      "DELETE FROM laporan WHERE id = ? AND user_id = ?",
      [id, req.user.id],
      (err, result) => {
        if (result.affectedRows === 0) {
          return res.status(403).json("Bukan laporan kamu");
        }
        res.json("Deleted");
      }
    );
  }
};

export const deleteStatusMessage = (
  req,
  res
) => {

  const { id } = req.params;

  db.query(
    "UPDATE laporan SET status_message=NULL WHERE id=?",
    [id],
    (err) => {

      if (err)
        return res
          .status(500)
          .json(err);

      res.json(
        "Catatan berhasil dihapus"
      );
    }
  );
};

export const updateStatus = (
  req,
  res
) => {

  const { id } = req.params;

  const {
    status,
    status_message,
  } = req.body;

  // ambil laporan
  db.query(
    "SELECT * FROM laporan WHERE id=?",
    [id],
    (err, data) => {

      if (err)
        return res
          .status(500)
          .json(err);

      if (data.length === 0) {
        return res
          .status(404)
          .json(
            "Laporan tidak ditemukan"
          );
      }

      const laporan = data[0];

      // STATUS SUDAH ADA
      if (
        laporan.status ===
        "approved" ||
        laporan.status ===
        "rejected"
      ) {

        // STATUS TIDAK BOLEH BERUBAH
        if (
          status !== laporan.status
        ) {
          return res
            .status(400)
            .json(
              "Status tidak bisa diubah lagi"
            );
        }

        // BOLEH EDIT CATATAN
        db.query(
          "UPDATE laporan SET status_message=? WHERE id=?",
          [
            status_message,
            id,
          ],
          (err) => {

            if (err)
              return res
                .status(500)
                .json(err);

            return res.json(
              "Catatan berhasil diupdate"
            );
          }
        );
      }

      // STATUS PERTAMA KALI
      else {

        db.query(
          "UPDATE laporan SET status=?, status_message=? WHERE id=?",
          [
            status,
            status_message,
            id,
          ],
          (err) => {

            if (err)
              return res
                .status(500)
                .json(err);

            res.json(
              "Status berhasil diupdate"
            );
          }
        );
      }
    }
  );
};