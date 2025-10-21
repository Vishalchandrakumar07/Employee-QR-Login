"use client";
import { useState } from "react";
import QRCode from "qrcode";
import { supabase } from "@/lib/supabaseClient";

export default function GenerateQR() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  const handleGenerate = async () => {
    const token = crypto.randomUUID();

    // Save employee to Supabase
    await supabase.from("employees").insert({
      name,
      email,
      qr_token: token,
    });

    // Generate QR code with token embedded
    const qrData = await QRCode.toDataURL(
      `${window.location.origin}/scan?token=${token}`
    );
    setQrUrl(qrData);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Generate Employee QR</h1>
      <input
        className="border p-2 mb-2"
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="border p-2 mb-2"
        placeholder="Employee Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleGenerate} className="bg-blue-500 text-white px-4 py-2">
        Generate QR
      </button>

      {qrUrl && (
        <div className="mt-4">
          <img src={qrUrl} alt="QR Code" />
          <p className="text-sm mt-2">Scan to login</p>
        </div>
      )}
    </div>
  );
}
