const test = require("node:test");
const assert = require("node:assert");
const { getExcuse } =
	require("./excuse.js");

test("return the first excuse", () => {
	assert.strictEqual(getExcuse(0), "Better Ex1");
});

