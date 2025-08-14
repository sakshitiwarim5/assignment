import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

const TermsPage = () => {
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch("/content/terms.md")
      .then((res) => res.text())
      .then((text) => setContent(text))
      .catch((err) => console.error("Error loading terms:", err));
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Terms and Conditions</h1>
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
};

export default TermsPage;
