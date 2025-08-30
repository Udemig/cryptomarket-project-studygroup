import API from "./api.js";
import { renderLoader, renderTrendCoins, uiElements } from "./ui.js";

// Api classın'dan bir örnek al
const api = new API();

// Sayfa yüklendiği anda api isteği at

document.addEventListener("DOMContentLoaded", () => {
  // Loader'ı render et
  renderLoader(uiElements.cardsWrapper);
  // Api'a istek at
  api.getTrendCoins().then((trendCoins) => {
    renderTrendCoins(trendCoins);
  });
});
