import { createRoot } from "react-dom/client";
import "@fontsource/press-start-2p/latin-400.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "lenis/dist/lenis.css";
import "./style.css";
import App from "./App";
history.scrollRestoration="manual";
createRoot(document.getElementById("root")!).render(<App />);
