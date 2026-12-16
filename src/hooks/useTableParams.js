import { useCallback, useEffect, useState } from "react"

function readParams() {
  const search = new URLSearchParams(window.location.search);

  return {
    page: Math.max(1, Number(search.get("page")) || 1),
    pageSize: [10, 20, 50].includes(Number(search.get("pageSize")))
      ? Number(search.get("pageSize"))
      : 10,
    sortBy: search.get("sortBy") || "",
    order: search.get("order") === "desc" ? "desc" : "asc",
    q: search.get("q") || "",
    gender: search.get("gender") || "",
  };
}

function subscribe(callback) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

export function useTableParams() {
  const [params, setParams] = useState(readParams);

  useEffect(() => {
    const handleChange = () => setParams(readParams());
    window.addEventListener("popstate", handleChange);
    return () => window.removeEventListener("popstate", handleChange);
  }, []);
  const update = useCallback((changes) => {
    const next = { ...readParams(), ...changes };

    if (!("page" in changes)) {
      next.page = 1;
    }

    const search = new URLSearchParams();

    for (const [key, value] of Object.entries(next)) {
      if (value && value !== 1 && value !== 10 && value !== "asc") {
        search.set(key, String(value));
      } else if (key === "sortBy" || key === "q" || key === "gender") {
        if (value) search.set(key, String(value));
      }
    }

    const query = search.toString();
    const url = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname;

    window.history.pushState(null, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);

  return [params, update];
}
