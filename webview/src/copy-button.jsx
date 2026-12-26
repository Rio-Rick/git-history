import React, { useEffect, useState } from "react";

// A button that puts `text` in the clipboard and says if it worked
export default function CopyButton({ text, children, onClick, ...props }) {
  const [result, setResult] = useState(null);

  useEffect(() => setResult(null), [text]);
  useEffect(() => {
    if (!result) return undefined;
    const timer = setTimeout(() => setResult(null), 1500);
    return () => clearTimeout(timer);
  }, [result]);

  const copy = async e => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setResult("Copied!");
    } catch (error) {
      console.error("Could not copy:", error);
      setResult("Copy failed");
    }
  };

  return (
    <button type="button" {...props} onClick={copy}>
      {result || children}
    </button>
  );
}
