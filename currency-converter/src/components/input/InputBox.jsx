import React, { useId } from "react";

export function InputBox({
  label,
  currencyOptions = [],
  amount = "",
  onAmountChange,
  onCurrencyChange,
  selectCurrency = "usd",
  amountDisabled = false,
  className = "",
  placeholder,
}) {
  const amountInputId = useId();
  const currencyId = useId();

  return (
    <div className={`w-full bg-white rounded-xl p-4 flex gap-3 text-sm ${className}`}>
      <div className="w-1/2 min-w-0">
        <label className="text-black/50 mb-2 inline-block" htmlFor={amountInputId}>
          {label}
        </label>
        <input
          id={amountInputId}
          className="outline-none w-full bg-transparent py-1.5 text-lg font-semibold text-gray-900 placeholder:text-gray-400 placeholder:font-normal"
          placeholder={placeholder}
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          value={amount}
          disabled={amountDisabled}
          readOnly={!onAmountChange}
          onChange={(e) => onAmountChange && onAmountChange(e.target.value)}
        />
      </div>

      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <label className="text-black/50 mb-2 w-full" htmlFor={currencyId}>
          Currency type
        </label>
        <select
          id={currencyId}
          className="rounded-lg px-2 py-1.5 bg-gray-100 cursor-pointer outline-none font-semibold uppercase max-w-full"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={!currencyOptions.length}
        >
          {currencyOptions.length > 0 ? (
            currencyOptions.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))
          ) : (
            <option value={selectCurrency}>{selectCurrency}</option>
          )}
        </select>
      </div>
    </div>
  );
}
