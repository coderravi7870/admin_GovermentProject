import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import StoreContext from "./store/CreateMasterContext.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StoreContext>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StoreContext>
);
