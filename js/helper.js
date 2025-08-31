// Coin fiyatını formatlayan fonksiyon
const formatPrice = (number) => {
  // 108612.64715816581 -> 108.612,64

  // parametre olarak alınan ondalıklı sayının devreden kısmını 2 basamaklı olacak şekilde ayarla
  let formattedNumber = Number(number).toFixed(2);

  // Ondalıklı sayının içerisindeki "." yı "," yap
  formattedNumber = formattedNumber.replace(".", ",");

  let integerPart = formattedNumber.split(",")[0];
  let decimalPart = formattedNumber.split(",")[1];

  // Regex ile integerPart'ı binlik ayırıcıyla formatla
  integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  // integer ve decimal kısmı tekrar birleştir
  return `${integerPart},${decimalPart}`;
};

// Market Cap'i formatlayan fonksiyon

const formatMarketCap = (number) => {
  // Eğer sayı milyar'dan büyükse
  if (number >= 1000000000) {
    return (number / 1000000000).toFixed(1).replace(".", ",") + " Billion";
  }
  // Eğer sayı milyon'dan büyükse
  else if (number >= 1000000) {
    return (number / 1000000).toFixed(1).replace(".", ",") + " Million";
  }
};

export { formatPrice, formatMarketCap };
