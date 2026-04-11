"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const demandOption = require("yargs");
const choices = require("yargs");
const yargs = require("yargs");
const prng = require('./prng');
const cipher = require('./cipher');
const decipher = require('./decipher');
console.log('process.argv', process.argv);
const argv = yargs(process.argv.slice(2))
    .scriptName('cli')
    .command({
    command: 'prng',
    describe: 'Generate a pseudo-random number',
    builder: {
        type: {
            choices: ["bytes", "int", "uuid"],
            description: 'Type of random output',
            demandOption: true
        },
        size: {
            alias: 's',
            description: 'Aleatority size',
            default: 16
        },
        max: {
            type: 'number',
            default: 100
        },
        min: {
            type: 'number',
            default: 0
        },
        encoding: {
            alias: 'enc',
            choices: [
                "ascii",
                "utf8",
                "utf-8",
                "utf16le",
                "utf-16le",
                "ucs2",
                "ucs-2",
                "base64",
                "base64url",
                "latin1",
                "binary",
                "hex",
            ],
            default: "hex",
        },
    },
    handler: (args) => {
        console.log(prng(args.type, args.size || 16, args.min || 0, args.max || 100, args.encoding || 'hex'));
    },
})
    .command({
    command: 'cipher',
    describe: 'Encrypt a file using AES',
    handler: ({ password, salt, size, input, output }) => {
        cipher(password, salt, size, input, output);
    },
    builder: {
        password: {
            alias: 'p',
            description: 'Password for encryption',
            type: 'string'
        },
        salt: {
            description: 'Salt for key derivation',
            type: 'string'
        },
        size: {
            choices: [128, 192, 256],
            description: "The size of the key",
            default: 128,
        },
        input: {
            alias: "i",
            description: "The file to be encrypted",
            type: "string",
            demandOption: true
        },
        output: {
            alias: "o",
            description: "The output file for the encrypted data",
            type: "string",
            demandOption: true,
        },
    },
})
    .command({
    command: 'decipher',
    describe: 'Decrypt a file using AES',
    handler: ({ password, salt, size, input, output }) => {
        decipher(password, salt, size, input, output);
    },
    builder: {
        password: {
            alias: 'p',
            description: 'Password for encryption',
            type: 'string'
        },
        salt: {
            description: 'Salt for key derivation',
            type: 'string'
        },
        size: {
            choices: [128, 192, 256],
            description: "The size of the key",
            default: 128,
        },
        input: {
            alias: "i",
            description: "The file to be encrypted",
            type: "string",
            demandOption: true
        },
        output: {
            alias: "o",
            description: "The output file for the encrypted data",
            type: "string",
            demandOption: true,
        },
    },
})
    .demandCommand(1, 'You need to specify a command')
    .strict()
    .help()
    .parse();
console.log(argv);
//# sourceMappingURL=index.js.map