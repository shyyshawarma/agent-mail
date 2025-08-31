"use client";
import { useState } from "react";

export default function Home() {
  const [companyName, setCompanyName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [emailText, setEmailText] = useState("");
  const [loading, setLoading] = useState(false);

  const generateEmail = async () => {
    setLoading(true);
    const res = await fetch("/api/generateEmail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companyName }),
    });
    const data = await res.json();
    setEmailText(data.emailText || "");
    setLoading(false);
  };

  const sendEmail = async () => {
    await fetch("/api/sendEmail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companyEmail, emailText }),
    });
    alert("Email sent!");
  };

  const savePdf = async () => {
    const res = await fetch("/api/savePdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emailText }),
    });
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "email.pdf";
    a.click();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Email Generator</h1>

      <input
        type="text"
        placeholder="Company Name"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
      />
      <br />
      <input
        type="email"
        placeholder="Company Email"
        value={companyEmail}
        onChange={(e) => setCompanyEmail(e.target.value)}
      />
      <br />

      <button onClick={generateEmail} disabled={loading}>
        {loading ? "Generating..." : "Generate Email"}
      </button>

      {emailText && (
        <>
          <textarea
            value={emailText}
            onChange={(e) => setEmailText(e.target.value)}
            rows={10}
            cols={60}
          />
          <br />
          <button onClick={sendEmail}>Send Email</button>
          <button onClick={savePdf}>Save as PDF</button>
        </>
      )}
    </div>
  );
}
