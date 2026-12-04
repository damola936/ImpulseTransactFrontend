import axios from "axios";
import {encryptPayload, decryptPayload} from "./crypto";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: { Accept: "application/json",
        "Content-Type": "application/json" },
});

const SKIP_ENCRYPT = ["/files"]

// ── Request Interceptor: encrypt outgoing body ──────────────────────
api.interceptors.request.use(async (config) => {
    const shouldSkip = SKIP_ENCRYPT.some((path) => config.url?.startsWith(path));
  if (config.data && typeof config.data === "object"
     && !(config.data instanceof FormData) && !shouldSkip) {
    const json = JSON.stringify(config.data);
    const encrypted = await encryptPayload(json);

    // Replace the body with the encrypted envelope
    config.data = { payload: encrypted };
  }
  return config;
});

// ── Response Interceptor: decrypt incoming body ─────────────────────
api.interceptors.response.use(async (response) => {
  if (response.data?.payload) {
    const decrypted = await decryptPayload(response.data.payload);
    response.data = JSON.parse(decrypted);
  }
  return response;
});

export default api;