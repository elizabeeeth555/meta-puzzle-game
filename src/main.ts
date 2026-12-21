import { APP_TITLE } from "./title";

const root = document.querySelector<HTMLDivElement>("#app");
if (root) {
  root.textContent = APP_TITLE;
}
