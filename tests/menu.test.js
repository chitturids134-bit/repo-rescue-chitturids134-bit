const { test } = require("node:test");
const assert = require("node:assert/strict");
const { menuRoute } = require("../src/routes/menu");

test("GET menu returns all items with formatted prices", () => {
  const res = {
    statusCode: null,
    headers: {},
    body: "",

    writeHead(statusCode, headers) {
      this.statusCode = statusCode;
      this.headers = headers;
    },

    end(body) {
      this.body = body;
    },
  };

  menuRoute({}, res);

  assert.equal(res.statusCode, 200);
  assert.equal(res.headers["Content-Type"], "application/json");

  const items = JSON.parse(res.body);

  assert.equal(items.length, 4);
  assert.equal(items[0].name, "Masala Dosa");
  assert.equal(items[0].price, "Rs 45.00");
});
