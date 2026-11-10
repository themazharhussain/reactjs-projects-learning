import React, { useMemo, useState } from "react";
import { POPULAR_CURRENCIES } from "./constants";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("pkr");

  // Custom hook: fetches the latest rates for the "from" currency
  const { rates, loading, error } = useCurrencyInfo(from);

  const currencyOptions = useMemo(() => {
    const all = Object.keys(rates);
    if (!all.length) return [];
    const popular = POPULAR_CURRENCIES.filter((c) => all.includes(c));
    const rest = all.filter((c) => !popular.includes(c)).sort();
    return [...popular, ...rest];
  }, [rates]);

  const rate = rates[to];
  const numericAmount = Number(amount);
  const convertedAmount =
    rate && amount !== "" && numericAmount >= 0
      ? String(Math.round(numericAmount * rate * 100) / 100) // number inputs can't show "1,000"
      : "";

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 bg-gradient-to-br from-slate-900 via-blue-900 to-sky-700">
      <div className="w-full max-w-md border border-white/20 rounded-2xl p-5 backdrop-blur-sm bg-white/10 shadow-2xl">
        <h1 className="text-white text-2xl font-bold text-center mb-5">Currency Converter</h1>
        <form onSubmit={(e) => e.preventDefault()}>
          <InputBox
            label="From"
            currencyOptions={currencyOptions}
            amount={amount}
            onAmountChange={setAmount}
            onCurrencyChange={setFrom}
            selectCurrency={from}
            placeholder="Enter amount"
          />
          <div className="relative w-full h-0.5">
            <button
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 hover:bg-blue-500 text-white px-3 py-0.5 text-sm"
              type="button"
              onClick={swap}
            >
              ⇅ Swap
            </button>
          </div>
          <InputBox
            className="mt-1"
            label="To"
            currencyOptions={currencyOptions}
            amount={convertedAmount}
            onCurrencyChange={setTo}
            selectCurrency={to}
            placeholder={loading ? "Loading…" : "Converted amount"}
          />
        </form>

        <p className="mt-4 text-center text-sm text-white/80 min-h-5">
          {error
            ? error
            : loading
            ? "Loading exchange rates…"
            : rate
            ? `1 ${from.toUpperCase()} = ${rate.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${to.toUpperCase()}`
            : ""}
        </p>
      </div>
    </div>
  );
}

export default App;
