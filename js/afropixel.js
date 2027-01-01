import pictures from "../pictures.json" with { type: "json" };
import { App } from "./App.js";

const app = new App({ images: pictures });
app.mount(document.getElementById("app"));