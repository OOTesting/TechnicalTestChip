// helpers/assertions.js
function expectValidRatesResponse(res) {
  expect(res.status).toBe(200);
  expect(res.body).toHaveProperty("success", true)
}

module.exports = { expectValidRatesResponse };
