const supertest = require("supertest");

const BASE_URL = "https://api.exchangeratesapi.io/v1";

function api() {
  return supertest(BASE_URL);
}

module.exports = { api };
