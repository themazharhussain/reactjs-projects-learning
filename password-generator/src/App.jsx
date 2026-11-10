import React, { useCallback, useEffect, useRef, useState } from "react";

const LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?/";

// Cryptographically secure random integer in [0, max)
function randomInt(max) {
  const buf = new Uint32Array(1);
  window.crypto.getRandomValues(buf);
  return buf[0] % max;
}

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);
  const [copied, setCopied] = useState(false);
  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let pool = LETTERS;
    // Make sure every selected character type appears at least once
    const required = [LETTERS[randomInt(LETTERS.length)]];
    if (numbers) {
      pool += NUMBERS;
      required.push(NUMBERS[randomInt(NUMBERS.length)]);
    }
    if (symbols) {
      pool += SYMBOLS;
      required.push(SYMBOLS[randomInt(SYMBOLS.length)]);
    }

    const chars = [...required];
    while (chars.length < length) chars.push(pool[randomInt(pool.length)]);

    // Shuffle so the required characters are not always at the start
    for (let i = chars.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    setPassword(chars.join(""));
    setCopied(false);
  }, [length, numbers, symbols]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const handleCopyPassword = useCallback(async () => {
    passwordRef.current?.select();
    try {
      await window.navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }, [password]);

  const strength =
    length >= 16 && numbers && symbols
      ? { label: "Strong", color: "bg-green-500", width: "w-full" }
      : length >= 12 && (numbers || symbols)
      ? { label: "Good", color: "bg-yellow-400", width: "w-2/3" }
      : { label: "Weak", color: "bg-red-500", width: "w-1/3" };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Password Generator</h1>

      <div className="w-full max-w-xl bg-slate-800 p-5 rounded-2xl shadow-lg">
        <div className="flex items-stretch">
          <input
            className="outline-none w-full min-w-0 h-11 rounded-l-lg text-yellow-700 font-mono font-bold px-3 bg-white"
            type="text"
            value={password}
            readOnly
            aria-label="Generated password"
            ref={passwordRef}
          />
          <button
            className="bg-blue-500 hover:bg-blue-700 h-11 px-4 rounded-r-lg font-medium shrink-0"
            onClick={handleCopyPassword}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <div className="mt-3 flex items-center gap-3 text-sm">
          <div className="h-2 flex-1 rounded-full bg-slate-600 overflow-hidden">
            <div className={`h-full ${strength.color} ${strength.width} transition-all`} />
          </div>
          <span className="w-14 text-right text-slate-300">{strength.label}</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-yellow-600 font-semibold">
          <label className="flex items-center gap-2 grow">
            <input
              type="range"
              min="6"
              max="32"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="grow cursor-pointer accent-blue-500"
            />
            <span className="whitespace-nowrap">Length ({length})</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={numbers}
              onChange={(e) => setNumbers(e.target.checked)}
              className="accent-blue-500"
            />
            Numbers
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={symbols}
              onChange={(e) => setSymbols(e.target.checked)}
              className="accent-blue-500"
            />
            Symbols
          </label>
        </div>

        <button
          onClick={generatePassword}
          className="mt-5 w-full rounded-lg bg-slate-700 hover:bg-slate-600 py-2 font-medium"
        >
          Generate new password
        </button>
      </div>
    </main>
  );
}

export default App;
