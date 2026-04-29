const express = require("express");
const router = express.Router();

let usersItems = {
  "admin@gmail.com": [
    { id: 1, name: "Arroz", done: false }
  ],
  "user@gmail.com": [
    { id: 2, name: "Leite", done: true }
  ]
};

router.use((req, res, next) => {
  const email = req.headers["user-email"];

  if (!email) return res.status(401).send("No user");

  if (!usersItems[email]) {
    usersItems[email] = [];
  }

  req.userEmail = email;
  next();
});

router.get("/", (req, res) => {
  res.json(usersItems[req.userEmail]);
});

router.post("/", (req, res) => {
  const newItem = {
    id: Date.now(),
    name: req.body.name,
    done: false
  };

  usersItems[req.userEmail].push(newItem);
  res.json(newItem);
});

router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const items = usersItems[req.userEmail];

  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).send("Not found");

  if (req.body.name) {
    item.name = req.body.name;
  } else {
    item.done = !item.done;
  }

  res.json(item);
});

router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  usersItems[req.userEmail] =
    usersItems[req.userEmail].filter(i => i.id !== id);

  res.send("Deleted");
});

module.exports = router;