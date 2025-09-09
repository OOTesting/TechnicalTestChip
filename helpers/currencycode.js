const currencyData = require("../data/currencyData.json");

const getTwoRandomCurrenciesWithNames = () => {
    // Get currency codes from the data object
    const currencyCodes = Object.keys(currencyData);

    // Randomise the array of codes and then select first 2 currencies
    const shuffled = currencyCodes.sort(() => 0.5 - Math.random());
    const randomCodes = shuffled.slice(0, 2);

    // Create an array of objects with the code 
    const randomCurrencies = randomCodes.map(code => (
        currencyData[code]
    ));

    return randomCurrencies;
};

const getThreeRandomCurrencies = () => {

  const currencyCodes = Object.keys(currencyData);

    // Randomise the array of codes and then select first 3 currency codes
  const shuffled = currencyCodes.sort(() => 0.5 - Math.random());
  const randomCodes = shuffled.slice(0, 3);

  
  return randomCodes;
};


module.exports = { getTwoRandomCurrenciesWithNames, getThreeRandomCurrencies };