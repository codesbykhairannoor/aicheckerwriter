"use client";

import { useState } from "react";
import { FileText, Trash2 } from "lucide-react";

export default function Editor({ dict, onTextChange }: { dict: any, onTextChange: (text: string) => void }) {
  const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    onTextChange(e.target.value);
  };

  const clearText = () => {
    setText("");
    onTextChange("");
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  return (
    <div className="editor-container glass-panel">
      <div className="editor-header">
        <h2><FileText size={20} /> Input Text</h2>
        <button className="btn-icon" onClick={clearText} title={dict.editor.clearBtn}>
          <Trash2 size={18} />
        </button>
      </div>
      
      <textarea
        className="text-area"
        placeholder={dict.editor.placeholder}
        value={text}
        onChange={handleChange}
      />
      
      <div className="editor-footer">
        <span>{wordCount} {dict.editor.wordCount}</span>
        <span>{charCount} {dict.editor.charCount}</span>
      </div>
    </div>
  );
}
