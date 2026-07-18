import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;

  console.log("HEADER:", header);

  if (!header) {
    return res.status(401).json({
      message: "Token tidak ada",
    });
  }

  const token = header.split(" ")[1];

  console.log("TOKEN:", token);

  jwt.verify(
    token,
    process.env.JWT_SECRET,
    (err, user) => {

      console.log("VERIFY ERROR:", err);
      console.log("USER:", user);

      if (err) {
        return res.status(403).json({
          message: "Token invalid",
        });
      }

      req.user = user;

      next();
    }
  );
};