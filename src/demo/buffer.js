import { Buffer } from "../../node_modules/buffer/index.js";

// The package reads base64url but does not write it.
const toString = Buffer.prototype.toString;
Buffer.prototype.toString = function (encoding, ...range) {
	if (encoding !== "base64url") return toString.call(this, encoding, ...range);
	return toString.call(this, "base64", ...range).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
};
const from = Buffer.from;
Buffer.from = (value, encoding, ...rest) => from(value, encoding === "base64url" ? "base64" : encoding, ...rest);

export { Buffer };
