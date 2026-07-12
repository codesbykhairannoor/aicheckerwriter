"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import Editor from "../../components/Editor";
import Analyzer from "../../components/Analyzer";
import type { Locale } from "../dictionaries";
import { getDictionary } from "../dictionaries";

export default function ClientPage({ lang, dict }: { lang: Locale, dict: ReturnType<typeof getDictionary> }) {
  const [text, setText] = useState("");

  return (
    <>
      <Navbar lang={lang} dict={dict} />
      <main className="main-container">
        <div className="header-section">
          <h1>{dict.meta.title}</h1>
          <p>{dict.meta.description}</p>
        </div>
        <div className="app-grid">
          <Editor dict={dict} onTextChange={setText} />
          <Analyzer dict={dict} text={text} />
        </div>
      </main>
    </>
  );
}
