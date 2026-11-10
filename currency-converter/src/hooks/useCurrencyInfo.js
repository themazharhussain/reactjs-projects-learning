import { useEffect, useState } from "react";

// Fetches exchange rates for `currencyCode` against every other currency.
// Returns { rates, date, loading, error }.
function useCurrencyInfo(currencyCode) {
  const [state, setState] = useState({ rates: {}, date: "", loading: true, error: "" });

  useEffect(() => {
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: "" }));

    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currencyCode}.json`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) =>
        setState({ rates: data[currencyCode] || {}, date: data.date, loading: false, error: "" })
      )
      .catch((error) => {
        if (error.name === "AbortError") return;
        setState({ rates: {}, date: "", loading: false, error: "Could not load exchange rates." });
      });

    return () => controller.abort();
  }, [currencyCode]);

  return state;
}

export default useCurrencyInfo;
