import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "./styles-paper.css";
import "./styles-site.css";
import "./styles-clinic.css";
import App from "./App";
import { startCloud } from "./lib/cloud";
import { applyDesign, applyLook, applyTheme } from "./lib/theme";
import { registerOffline } from "./lib/offline";

applyTheme();
applyLook();
applyDesign();
void startCloud();
registerOffline();

// Ask the browser to keep saved progress, so it isn't cleared automatically when the
// device is low on space or the site hasn't been visited for a while.
navigator.storage?.persist?.().catch(() => {});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
