import API from "./api.js";
import { formatMarketCap } from "./helper.js";

import {
  renderAllCoins,
  renderLoader,
  renderTrendCoins,
  uiElements,
} from "./ui.js";

// Api classın'dan bir örnek al
const api = new API();

// Sayfa yüklendiği anda api isteği at

document.addEventListener("DOMContentLoaded", async () => {
  // Loader'ı render et
  renderLoader(uiElements.cardsWrapper);
  // Api'a istek at
  api.getTrendCoins().then((trendCoins) => {
    renderTrendCoins(trendCoins);
  });

  const allCoins = await api.getAllCoins();

  renderAllCoins(allCoins);
});
