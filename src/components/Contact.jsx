import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  // handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("http://localhost:5000/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      alert("Pesan berhasil dikirim!");

      // buka WhatsApp
      window.open(
        `https://wa.me/6281234567890?text=Halo, saya ${formData.name}%0AEmail: ${formData.email}%0ANo HP: ${formData.phone}%0APesan: ${formData.message}`,
        "_blank"
      );

      // reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

    } catch (err) {
      alert("Gagal kirim pesan");
    }

    setLoading(false);
  };

  return (
    <div className="py-20 border-b border-gray-100">
      <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">
        Hubungi Kami
      </h2>

      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-500">
        
        <form className="space-y-5" onSubmit={handleSubmit}>
          
          {/* Nama */}
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nama"
            className="w-full border px-3 py-2 rounded"
            required
          />

          {/* Email */}
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full border px-3 py-2 rounded"
            required
          />

          {/* Phone */}
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Nomor Telepon"
            className="w-full border px-3 py-2 rounded"
            required
          />

          {/* Pesan */}
          <textarea
            id="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            placeholder="Pesan"
            className="w-full border px-3 py-2 rounded"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            {loading ? "Mengirim..." : "Kirim Pesan"}
          </button>
        </form>

        {/* 🔥 INFO KONTAK */}
        <div className="mt-8 border-t pt-5 space-y-4 text-sm text-blue-700">

          {/* Alamat */}
          <div className="flex items-start gap-3">
            <FaMapMarkerAlt className="mt-1 text-blue-600" />
            <p>
              Jl. Tamblong No.46 Bandung 40112 Kel. Kebon Pisang, 
              Kec. Sumur Bandung Kota Bandung, Jawa Barat, Indonesia
            </p>
          </div>

          {/* Telepon */}
          <div className="flex items-center gap-3">
            <FaPhoneAlt className="text-blue-600" />
            <a href="tel:0224204027" className="hover:underline">
              022-4204027
            </a>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-blue-600" />
            <a
              href="mailto:info@sagaraarsaatmaja.com"
              className="hover:underline"
            >
              info@sagaraarsaatmaja.com
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Contact;