"use client";

import { useState } from "react";

import { email } from "@/data";

const CopyEmail = () => {
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email is copied!");
    } catch {
      setMessage(`Copying is blocked here. My email is ${email}`);
    }
  };

  return (
    <>
      <button type="button" className="btn--secondary" onClick={handleCopy}>
        Copy my email address
      </button>
      <span className="copy-status" role="status">
        {message}
      </span>
    </>
  );
};

export default CopyEmail;
