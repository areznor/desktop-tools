import { languages, labels } from "./app-labels.js";
import { copy } from "./translations.js";

const menu = document.querySelector("[data-language]");
const key = "areznor.desktop-tools.language";
const url = new URL(location.href);
let saved;
try { saved = localStorage.getItem(key); } catch { /* Query parameters still work. */ }
let language = [url.searchParams.get("lang"), saved, "en"].find(code => Object.hasOwn(languages, code));

for (const [code, name] of Object.entries(languages)) {
  if (code !== "en") {
    const option = new Option(name, code);
    option.lang = code;
    menu.add(option);
  }
}

function render() {
  const strings = {...labels[language], ...copy[language]};
  document.documentElement.lang = language;
  document.documentElement.dir = ["ar", "arz", "ur"].includes(language) ? "rtl" : "ltr";
  menu.value = language;
  menu.setAttribute("aria-label", strings.language);
  for (const el of document.querySelectorAll("[data-t]")) el.textContent = strings[el.dataset.t];
  for (const link of document.querySelectorAll("a[href]")) {
    const target = new URL(link.href);
    if (target.origin !== location.origin || !target.pathname.endsWith("/")) continue;
    if (language === "en") target.searchParams.delete("lang");
    else target.searchParams.set("lang", language);
    link.href = target.href;
  }
}

menu.addEventListener("change", () => {
  language = menu.value;
  try { localStorage.setItem(key, language); } catch { /* Query parameters still work. */ }
  url.searchParams.set("lang", language);
  history.replaceState(null, "", url);
  render();
});
render();
