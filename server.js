const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let contacts = [];

app.post("/contacts", (req, res) => {

const { name, email, phone } = req.body;

if (!name || !email) {
  return res.status(400).json({
    error: "Name and email are required",
  });
}

const newContact = {
  id: contacts.length + 1 ,
  name,
  email,
  phone: phone || " ",
};

contacts.push(newContact);

res.status(201).json(newContact);
});

app.get("/contacts", (req, res) => {
  res.json(contacts);
});

app.listen(PORT, () => {
  console.log('Server running at http://localhost:${PORT}');
});
