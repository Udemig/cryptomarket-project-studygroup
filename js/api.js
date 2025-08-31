// Api işlemlerini daha kolay bir şekilde yönetmek için bir class yapısı oluşturalım.

class API {
  // Kurucu Metot
  constructor() {
    this.baseURL = "https://coinranking1.p.rapidapi.com";
    this.options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "e52e3bfef4msh2b3dc66d0cfb4a8p16624ejsn1c91d9af0240",
        "x-rapidapi-host": "coinranking1.p.rapidapi.com",
      },
    };
  }

  // Trends coinler için api isteği atacak fonksiyon

  async getTrendCoins() {
    // Api'a istek at
    const response = await fetch(`${this.baseURL}/coins`, this.options);

    // Api'dan gelen response'u Js'de kullanılabilir formata çevir
    const data = await response.json();

    return data.data.coins.slice(0, 3);
  }

  // Tüm coinler için api isteği atacak fonksiyon
  async getAllCoins() {
    // Api isteği at
    const response = await fetch(
      `${this.baseURL}/coins?limit=100`,
      this.options
    );

    // Api'dan gelen verileri js'e uygun formata çevir
    const data = await response.json();

    return data.data.coins;
  }
}

export default API;
