"use client";

import { useState, useEffect, useRef } from "react";
import { Loader2, Zap, Copy, CheckCircle } from "lucide-react";
import { humanizeText } from "../utils/staticHumanizer";

export default function Analyzer({ dict, text }: { dict: any, text: string }) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isHumanizing, setIsHumanizing] = useState(false);
  const [aiScore, setAiScore] = useState<number | null>(null);
  const [humanScore, setHumanScore] = useState<number | null>(null);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);
  
  const worker = useRef<Worker | null>(null);
  const [progressMsg, setProgressMsg] = useState("");

  useEffect(() => {
    // Initialize Web Worker
    worker.current = new Worker(new URL("../utils/aiWorker.ts", import.meta.url), {
      type: "module",
    });

    worker.current.addEventListener("message", (event) => {
      const { status, data, output, error } = event.data;

      if (status === "progress") {
        if (data.status === "downloading") {
          setProgressMsg(`Downloading AI Engine...`);
        } else if (data.status === "ready") {
          setProgressMsg("");
        }
      } else if (status === "complete") {
        const result = output[0];
        let ai = 0;
        let human = 0;
        
        // Handle standard HF labels
        if (result.label.toLowerCase().includes("ai") || result.label === "LABEL_1") {
          ai = Math.round(result.score * 100);
          human = 100 - ai;
        } else {
          human = Math.round(result.score * 100);
          ai = 100 - human;
        }
        
        setAiScore(ai);
        setHumanScore(human);
        setIsAnalyzing(false);
        setProgressMsg("");
        
        // After analyzing, trigger static humanize
        setIsHumanizing(true);
        setTimeout(() => {
          const humanized = humanizeText(text);
          setOutput(humanized);
          setIsHumanizing(false);
        }, 500); // Small delay just for UX
      } else if (status === "error") {
        alert("Error analyzing text: " + error);
        setIsAnalyzing(false);
        setProgressMsg("");
      }
    });

    return () => {
      worker.current?.terminate();
    };
  }, [text]);

  const analyzeAndHumanize = () => {
    if (!text) {
      alert(dict.analyzer.errorEmpty);
      return;
    }

    setIsAnalyzing(true);
    setProgressMsg("Starting analyzer...");
    worker.current?.postMessage({ text });
  };

  const copyText = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="analyzer-container glass-panel">
      <div className="score-card">
        <div className="score-info">
          <h3>{dict.analyzer.aiLikelihood}</h3>
          <div className="score-value score-ai">{aiScore !== null ? `${aiScore}%` : "--"}</div>
        </div>
        <div className="score-info" style={{ textAlign: 'right' }}>
          <h3>{dict.analyzer.humanLikelihood}</h3>
          <div className="score-value score-human">{humanScore !== null ? `${humanScore}%` : "--"}</div>
        </div>
      </div>

      <div className="status-badge">
        {isAnalyzing ? (
          <><Loader2 size={16} className="spinner" /> {progressMsg || dict.analyzer.statusAnalyzing}</>
        ) : isHumanizing ? (
          <><Loader2 size={16} className="spinner" /> {dict.analyzer.statusHumanizing}</>
        ) : (
          <><CheckCircle size={16} /> {dict.analyzer.statusReady}</>
        )}
      </div>

      <div className="result-box">
        <div className="result-box-header">
          <span style={{ fontWeight: 600 }}>Output</span>
          <button className="btn-icon" onClick={copyText} disabled={!output} title={dict.analyzer.copyBtn}>
            {copied ? <CheckCircle size={16} color="var(--accent-success)" /> : <Copy size={16} />}
          </button>
        </div>
        <div style={{ color: output ? 'var(--text-primary)' : 'var(--text-secondary)', opacity: output ? 1 : 0.5 }}>
          {output || "Output will appear here after humanizing..."}
        </div>
        {copied && (
          <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', background: 'var(--accent-success)', color: 'white', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem' }}>
            {dict.analyzer.copiedToast}
          </div>
        )}
      </div>

      <button 
        className="btn-primary" 
        onClick={analyzeAndHumanize}
        disabled={!text || isAnalyzing || isHumanizing}
      >
        {(isAnalyzing || isHumanizing) ? <Loader2 className="spinner" /> : <Zap />}
        {dict.analyzer.humanizeBtn}
      </button>
    </div>
  );
}
