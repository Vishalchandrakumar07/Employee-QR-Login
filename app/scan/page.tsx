"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ScanPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [message, setMessage] = useState("Verifying...");

  useEffect(() => {
    if (token) {
      fetch(`/api/scan?token=${token}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.error) setMessage(data.error);
          else setMessage(`✅ Welcome ${data.name}! Checked in at ${data.time}`);
        })
        .catch(() => setMessage("Error verifying QR code"));
    } else {
      setMessage("Invalid QR");
    }
  }, [token]);

  return (
    <div className="flex items-center justify-center h-screen">
      <h1 className="text-xl font-semibold">{message}</h1>
    </div>
  );
}

// Disable static pre-rendering
export const dynamic = "force-dynamic";
