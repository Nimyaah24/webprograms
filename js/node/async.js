
// require file system
const fs = require('fs')

// read the file
// promise base
// req and response
fs.readFile('./tt.txt', 'utf-8', (error, data) => {

    // response
    // second read
    console.log(data);
})

// first priority
// first read this line
console.log("next line");
