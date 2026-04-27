const express = require("express");
const router = express.Router();

const user = {
  email: "admin@gmail.com",
  password: "1234"
};

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === user.email && password === user.password) {
    return res.json({ success: true });
  }

  res.status(401).json({ success: false });
});

module.exports = router;