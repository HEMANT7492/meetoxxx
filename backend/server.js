const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

// ===== Fake DB (Example) =====
const users = [
  { id: 1, username: "riderhemant00", email: "hemantsharma7493@gmail.com" }
];

// ===== CHECK EMAIL =====
app.get("/getUserByEmail/:email", (req, res) => {
  const email = req.params.email.toLowerCase().trim();

  const user = users.find(
    u => u.email.toLowerCase().trim() === email
  );

  if (!user) {
    return res.status(404).json({ message: "User Not Found" });
  }

  res.json({ data: user });
});


// ===== LOGIN TOKEN =====
app.post("/oauth2callback", (req, res) => {
  const token = jwt.sign(
    { google: true },
    "SECRETKEY",
    { expiresIn: "1d" }
  );

  res.json({ token });
});

app.listen(3001, () =>
  console.log("Server running 3001")
);
