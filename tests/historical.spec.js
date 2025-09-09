// In your test file (e.g., tests/historical.spec.js)
const env = process.env.NODE_ENV || "test";
require("dotenv").config({ path: `./.env.${env}` });
const { api } = require("../helpers/request");
const { logResponse } = require("../helpers/logger");
const { expectValidRatesResponse } = require("../helpers/assertions");
const { getPastDate } = require("../helpers/date");
const { getThreeRandomCurrencies } = require("../helpers/currencycode");


describe("Return 3 historical exchange rates based upon a specified date", () => {
  const apiKey = process.env.EXCHANGE_API_KEY;

  test("Return 3 historical rates for EUR", async () => {
    // Use a past date for historical data
    const formattedPastDate = getPastDate(14); 

    const randomSymbols = getThreeRandomCurrencies();
   
    const res = await api()
      .get(`/${formattedPastDate}`)  // Use the date as part of the path for historical data
      .query({
        access_key: apiKey,
        base: "EUR",
        symbols:  randomSymbols.join(',')
      });

    // Log the response
    logResponse(res);
      
    // Run common assertions
    expectValidRatesResponse(res);

    // Ensure the response date matches the requested one and includes historical
    expect(res.body).toHaveProperty("historical", true);
    expect(res.body.date).toBe(formattedPastDate);

    // Check that the random currency codes match 
    randomSymbols.forEach(symbol => {
      expect(res.body.rates).toHaveProperty(symbol);
    });
  });
});