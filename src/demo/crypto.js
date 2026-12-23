// The few functions of node:crypto and node:util that the Pairlist server uses, for the browser.
import { Buffer } from "node:buffer";
import { sha256 } from "@noble/hashes/sha2.js";

const bytes = (data) => (typeof data === "string" ? new TextEncoder().encode(data) : data);

export const randomBytes = (size) => Buffer.from(crypto.getRandomValues(new Uint8Array(size)));
export const randomUUID = () => crypto.randomUUID();
export const timingSafeEqual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

export function createHash() {
	const hash = sha256.create();
	return {
		update(data) {
			hash.update(bytes(data));
			return this;
		},
		digest(encoding) {
			const result = Buffer.from(hash.digest());
			return encoding ? result.toString(encoding) : result;
		},
	};
}

// The passwords of the demo protect nothing, so they are not stretched.
export function scrypt(password, salt, length, options, done) {
	const first = sha256(bytes(password + salt));
	done(null, Buffer.concat([first, sha256(first)]).subarray(0, length));
}

export const promisify =
	(fn) =>
	(...args) =>
		new Promise((resolve, reject) => {
			fn(...args, (error, result) => (error ? reject(error) : resolve(result)));
		});
