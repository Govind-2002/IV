"use client";

import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function RazorpayTestButton() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const loadRazorpay = async () => {
    const res = await fetch("http://localhost:5000/api/v1/payments/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 500 }),
    });

    const data = await res.json();
    if (!res.ok) return alert("Failed to create Razorpay order");

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!, // from .env.local
      amount: data.amount,
      currency: data.currency,
      name: "Imperial Viraasat",
      description: "Test Payment for Booking",
      order_id: data.id,
      handler: async function (response: any) {
        const verifyRes = await fetch("http://localhost:5000/api/v1/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });

        const verifyData = await verifyRes.json();
        if (verifyRes.ok) {
          alert("✅ Payment successful!");
          console.log(verifyData);
        } else {
          alert("❌ Payment verification failed.");
        }
      },
      prefill: {
        name: "Ayush Dhimmar",
        email: "ayush@example.com",
        contact: "9000000000",
      },
      theme: {
        color: "#8e44ad",
      },
    };

    const razorpay = new (window as any).Razorpay(options);
    razorpay.open();
  };

  return (
    <div className="p-6">
      <Button onClick={loadRazorpay}>Pay ₹500 (Test)</Button>
    </div>
  );
}
