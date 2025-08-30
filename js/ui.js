// Arayüz elemanlarını bir arada tutan obje
const uiElements = {
  cardsWrapper: document.querySelector(".card-wrapper"),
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

  console.log(coins);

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

         <p class="price">$ ${Number(coin.price).toFixed(2)}</p>

          <p class="${coin.change > 0 ? "increase" : "decrease"} ">${
        coin.change
      }.%</p>
        </div>`;
    })
    .join(" ");

  // Oluşturulan html'i arayüze dinamik şekilde yerleştir
  uiElements.cardsWrapper.innerHTML = trendsHtml;
};

export { uiElements, renderTrendCoins, renderLoader };
