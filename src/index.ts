const yargs = require("yargs");
const prng = require('./prng');

console.log('process.argv', process.argv);

type PRNGArgs = {
    type: 'bytes' | 'int' | 'uuid';
    size?: number;
    min?: number;
    max?: number;
    encoding?: BufferEncoding;
};

const argv = yargs(process.argv.slice(2))
  .scriptName('cli')
  .command({
    command: 'prng',
    describe: 'Generate a pseudo-random number',
    builder: {
        type: {
            choices: ["bytes", "int", "uuid"] as const,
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
            ] as const,
            default: "hex",
        },
    },
    handler: (args: PRNGArgs) => {
        console.log(prng(args.type, args.size || 16, args.min || 0, args.max || 100, args.encoding || 'hex'));
    },
  })
  .demandCommand(1, 'You need to specify a command')
  .strict()
  .help()
  .parse();

console.log(argv);