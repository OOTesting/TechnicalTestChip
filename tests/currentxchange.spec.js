// Load env vars dynamically based on NODE_ENV
const env = process.env.NODE_ENV || "test"; // e.g., "test", "stage", "prod"
require("dotenv").config({ path: `./.env.${env}` });
const { api } = require("../helpers/request");
const { expectValidRatesResponse } = require("../helpers/assertions");
const { logResponse } = require("../helpers/logger");
const { getCurrentDate } = require("../helpers/date");


describe("Return Current Exchange Rates API", () => {
  const apiKey = process.env.EXCHANGE_API_KEY;

  test("response contains valid timestamp and date", async () => {
 
    
    const res = await api()
      .get("/latest")
      .query({ access_key: apiKey });
 

    // Log the response for debugging
    logResponse(res);

    //Common assertions check
    expectValidRatesResponse(res);

    
    // Check the date string is current date (UTC)
    const today = getCurrentDate();
    expect(res.body.date).toBe(today);

    // Check timestamp is within 1 hour of current system time
    const now = Math.floor(Date.now() / 1000);
    const diff = Math.abs(now - res.body.timestamp);

    expect(diff).toBeLessThanOrEqual(3600); // Within 1 hour
  });
});
