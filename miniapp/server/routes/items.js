const express = require("express");
const router = express.Router();

let items = [
  { id: 1, name: "Arroz", done: false },
  { id: 2, name: "Leite", done: true }
];

router.get("/", (req, res) => {
  res.json(items);
});


router.post("/", (req, res) => {
  const newItem = {
    id: Date.now(),
    name: req.body.name,
    done: false
  };

  items.push(newItem);
  res.json(newItem);
});


router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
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
  items = items.filter(i => i.id !== id);

  res.send("Deleted");
});

module.exports = router;