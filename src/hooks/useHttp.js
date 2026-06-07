import { useState } from "react";
import axios from "../service/axios";

export default function useHttp() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const sendRequest = async ({
    url,
    method,
    body = null,
    headers = {},
    rawHeader = null,
  }) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await axios({
        url,
        method,
        data: body,
        headers: rawHeader || {
          "Content-Type": "application/json",
          ...headers,
        },
      });

      if (response.status >= 200 && response.status < 300) {
        setData(response.data);
        return response.data;
      }

      return null;
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || "Something went wrong";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, error, data, sendRequest, setError, setData };
}
