const express = require("express");
const router = express.Router();

const users = [
  { email: "admin@gmail.com", password: "1234" },
  { email: "user@gmail.com", password: "1234" }
];

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    res.json({ message: "Login success" });
  } else {
    res.status(401).send("Invalid credentials");
  }
});

module.exports = router;