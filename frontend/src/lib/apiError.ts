import axios from "axios";


export function getErrorMessage(err: unknown, fallback = "Something went wrong. Please try again.") {
  if (!axios.isAxiosError(err)) return fallback;


  if (!err.response) return "Cannot reach the server. Is the API running?";

  const data = err.response.data;

 
  if (typeof data === "string" && data) return data;

 
  if (data && typeof data === "object" && "errors" in data) {
    const first = Object.values((data as { errors: Record<string, string[]> }).errors)[0];
    if (first?.[0]) return first[0];
  }

  return fallback;
}