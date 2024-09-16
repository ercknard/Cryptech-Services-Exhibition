// pages/readme.tsx
"use client";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

const ReadmePage = () => {
  const [content, setContent] = useState<string | null>(null);

  useEffect(() => {
    const fetchReadme = async () => {
      const response = await fetch(
        "https://raw.githubusercontent.com/ercknard/News/main/README.md"
      );
      const text = await response.text();
      setContent(text);
    };
    fetchReadme();
  }, []);

  return (
    <div>
      {content ? (
        <ReactMarkdown className="react">{content}</ReactMarkdown>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default ReadmePage;
