const crypto = require('crypto');
const { readFileSync } = require('fs');

type PathLike = string | Buffer | URL | number;

const hash = (algorithm: string, encoding: import('crypto').BinaryToTextEncoding, input: PathLike) => {
	return crypto.createHash(algorithm).update(readFileSync(input)).digest(encoding);
};

module.exports = hash;