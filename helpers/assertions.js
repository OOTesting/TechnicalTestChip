// helpers/assertions.js
function expectValidRatesResponse(res) {
  expect(res.status).toBe(200);
  expect(res.body).toHaveProperty("success", true)
}

function expectInvalidRatesResponse(res) {
   expect(res.body).toHaveProperty("error")
}

module.exports = { expectValidRatesResponse, expectInvalidRatesResponse };
