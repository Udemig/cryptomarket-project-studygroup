import { formatMarketCap, formatPrice } from "./helper.js";

// Arayüz elemanlarını bir arada tutan obje
const uiElements = {
  cardsWrapper: document.querySelector(".card-wrapper"),
  coinList: document.querySelector("#coin-list"),
};

// Loader render edecek fonksiyon

const renderLoader = (outlet) => {
  outlet.innerHTML = `
  <div class="spinner-wrapper">
  
  <div class="spinner">
   <div></div>
   <div></div>
   <div></div>
   <div></div>
   <div></div> 
   <div></div>
</div>
  </div>
  
  
  `;
};

// Trend coinleri render edecek fonksiyon
const renderTrendCoins = (coins) => {
  // Bu fonksiyondan beklentimiz api'dan alınan trend coinlerin her biri için ekrana bir crypto card'ı render etsin.

  const trendsHtml = coins
    .map((coin) => {
      // Map ile dönülen coinler için birer html oluştur

      return ` <div class="card">
          <h4>${coin.rank}.</h4>

          <img src="${coin.iconUrl}" alt="coin-image" />

          <div class="info">
            <h3>${coin.name}</h3>

            <h5>${coin.symbol}</h5>
          </div>

         <p class="price">$ ${formatPrice(coin.price)}</p>

          <p class="${coin.change > 0 ? "increase" : "decrease"} ">${
        coin.change
      }.%</p>
        </div>`;
    })
    .join(" ");

  // Oluşturulan html'i arayüze dinamik şekilde yerleştir
  uiElements.cardsWrapper.innerHTML = trendsHtml;
};

// Tüm coinleri render edecek fonksiyon
const renderAllCoins = (coins) => {
  // Bu fonksiyon dışarıdan veriklen her coin için bir tablo satırı oluştursun.Sonrasında bunu arayüze eklesin.

  const coinHtml = coins
    .map(
      (coin) => `        <tr>
            <td>${coin.rank}</td>
            <td><img src="${coin.iconUrl}" alt="coin-icon" /></td>
            <td>${coin.name}</td>
            <td>${formatMarketCap(coin.marketCap)}</td>
            <td>$ ${formatPrice(coin.price)}</td>
            <td class="change ${
              coin.change > 0 ? "change-increase" : "change-decrease"
            }">${coin.change}</td>
            <td><button>Trade</button></td>
          </tr>`
    )
    .join(" ");

  // Oluşturulan html'i arayüzde render et
  uiElements.coinList.innerHTML = coinHtml;
};

export { uiElements, renderTrendCoins, renderLoader, renderAllCoins };
