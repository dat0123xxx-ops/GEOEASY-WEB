export default { randomBytes: (n) => crypto.getRandomValues(new Uint8Array(n)) };
