import { useState, useEffect } from "react";
import { api } from "../services/api";
import useSocket from "./useSocket";

export default function useData(path) {
  const { version } = useSocket();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setError("");

    api(path)
      .then(rows => { if (active) setData(rows); })
      .catch(err => { if (active) { setData(null); setError(err.message); } });

    return () => { active = false; };
  }, [path, version]);

  return { data, error };
}
