"use client";

import React from "react";

export default function PdfButton() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <button className="ghost-btn" type="button" onClick={handlePrint} aria-label="Download as PDF">
      Download as PDF
    </button>
  );
}
