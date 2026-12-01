import fs from'node:fs';import{brotliDecompressSync as b}from'node:zlib';const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';eval(b(fs.readFileSync(import.meta.dirname+'/p')).toString());
void 0;
