const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());

// endpoint kirim
app.post("/send", async (req, res) => {
  const { name, email, phone, message } = req.body;

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "anggararesseler@gmail.com",
        pass: "gtulnwcrpjmbdshr" // bukan password gmail biasa
      }
    });

    await transporter.sendMail({
      from: email,
      to: "anggararesseler@gmail.com",
      subject: "Pesan dari Website",
      text: `
Nama: ${name}
Email: ${email}
No HP: ${phone}
Pesan: ${message}
      `
    });

    res.status(200).send("Berhasil dikirim");
  } catch (error) {
    console.log(error);
    res.status(500).send("Gagal kirim");
  }
});

app.listen(5000, () => {
  console.log("Server jalan di http://localhost:5000");
});