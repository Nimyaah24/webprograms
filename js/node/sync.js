
// file system
const { log } = require('console');
const fs = require('fs')

// to read file
// file format
// one by one format
const readfile=fs.readFileSync('./text.txt', 'utf-8')
// print
console.log(readfile);


// set the text
const textout = `${readfile} this is my first page ${Date.now()} `

// to write file
fs.writeFileSync('./text.txt', textout)

// print
console.log("file will be written");
