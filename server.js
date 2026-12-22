const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Your WiFi App Backend is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    app: "Your WiFi App"
  });
});

app.get("/api/check/:voucherCode", (req, res) => {
  const voucherCode = req.params.voucherCode;

  if (!voucherCode) {
    return res.status(400).json({
      error: "Voucher code is required"
    });
  }

  res.json({
    message: "Voucher received",
    voucherCode: voucherCode,
    status: "API connection pending"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(Your WiFi Backend running on port ${PORT});
});
