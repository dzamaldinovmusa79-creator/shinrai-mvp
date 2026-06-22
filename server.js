
const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const DB_FILE = "./db.json";

function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], orders: [], ledger: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.get("/", (req, res) => {
  res.send("SHINRAI MVP LIVE 🚀");
});

app.post("/register", (req, res) => {
  const db = readDB();
  const user = { id: Date.now().toString(), name: req.body.name };
  db.users.push(user);
  writeDB(db);
  res.json(user);
});

app.post("/order", (req, res) => {
  const db = readDB();

  const order = {
    id: Date.now().toString(),
    buyer: req.body.buyer,
    seller: req.body.seller,
    amount: req.body.amount,
    status: "HELD"
  };

  db.orders.push(order);
  db.ledger.push({
    id: Date.now().toString(),
    type: "HOLD",
    amount: order.amount,
    orderId: order.id
  });

  writeDB(db);
  res.json(order);
});

app.post("/confirm", (req, res) => {
  const db = readDB();
  const order = db.orders.find(o => o.id === req.body.orderId);

  if (!order) return res.status(404).json({ error: "not found" });

  const fee = Math.floor(order.amount * 0.1);
  const sellerGets = order.amount - fee;

  db.ledger.push({
    id: Date.now().toString(),
    type: "SELLER_PAYOUT",
    amount: sellerGets,
    orderId: order.id
  });

  db.ledger.push({
    id: Date.now().toString(),
    type: "PLATFORM_FEE",
    amount: fee,
    orderId: order.id
  });

  order.status = "COMPLETED";

  writeDB(db);
  res.json({ success: true, order });
});

app.listen(3000, () => console.log("SHINRAI MVP running on 3000"));
