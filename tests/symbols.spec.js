const env = process.env.NODE_ENV || "test"; 
require("dotenv").config({ path: `./.env.${env}` });
const { api } = require("../helpers/request");
const { logResponse } = require("../helpers/logger");
const { expectValidRatesResponse } = require("../helpers/assertions");
const { getTwoRandomCurrenciesWithNames } = require("../helpers/currencycode");



describe("Exchange Rates API - Symbols Endpoint", () => {
  const apiKey = process.env.EXCHANGE_API_KEY;

  test("Return both the name and the currency codes", async () => {
    const res = await api()
      .get("/symbols")
      .query({ access_key: apiKey });

    const randomCurrencyNames = getTwoRandomCurrenciesWithNames();
    
    //Log the response 
    logResponse(res);
      
    //Run common assertions 
    expectValidRatesResponse(res);

     
 // Check that the random currency name match from the list of named currencies
const currencyNames = Object.values(res.body.symbols);
randomCurrencyNames.forEach(currencyName => {
  expect(currencyNames).toContain(currencyName);
});
});

test("Return both the name and the currency codes", async () => {
    const res = await api()
      .get("/symbols")
      .query({ access_key: apiKey });

    const randomCurrencyNames = getTwoRandomCurrenciesWithNames();
    
    //Log the response 
    logResponse(res);
      
    //Run common assertions 
    expectValidRatesResponse(res);

     
 // Check that the random currency name match 
const currencyNames = Object.values(res.body.symbols);
randomCurrencyNames.forEach(currencyName => {
  expect(currencyNames).toContain(currencyName);
});
});



});