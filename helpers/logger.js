// helpers/logger.js
function logResponse(res) {
  console.log("Status:", res.status);
  console.log("Body:", JSON.stringify(res.body, null, 3));
}

module.exports = { logResponse };
