import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import egsaLogoUrl from "@assets/generated_images/egsa_logo.png";

// Set favicon to EGSA logo
(() => {
  const head = document.head;
  const existing = head.querySelector<HTMLLinkElement>('link[rel="icon"]');
  const link = existing ?? document.createElement("link");
  link.rel = "icon";
  link.type = "image/png";
  link.href = egsaLogoUrl;
  if (!existing) head.appendChild(link);
})();

createRoot(document.getElementById("root")!).render(<App />);
