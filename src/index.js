"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const yargs = require("yargs");
const prng = require('./prng');
const { argv } = yargs()
    .options({})
    .command({
    command: 'prng',
    describe: 'Generate a pseudo-random number',
    handler: (args) => {
        console.log(prng(args.type, args.size || 16, args.min || 0, args.max || 100, args.encoding || 'hex'));
    },
    builder: {
        type: {
            choices: ["bytes", "int", "uuid"],
            description: '',
            demandOption: true
        },
        size: {
            alias: 's',
            description: 'Aleatority size',
            default: 16
        },
        max: {
            type: 'number',
            default: 0
        },
        min: {
            type: 'number',
            default: 100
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
})
    .demandCommand(1, 'You need to specify a command')
    .help();
console.log(argv);
//# sourceMappingURL=index.js.map