// text changing
function heyclick() {
    document.getElementById("demo").innerText = "hey honey"
}

// btn content changing
// function heyclick() {
//     document.getElementById("btn").innerText="hey honey"
// }

// styling
function heyclick() {
    document.getElementById("demo").style.color = "green"
}

// alert()
// function heyclick() {
//     alert("hey")
// }

// prompt
// function heyclick() {
//     prompt("hey")
// }

// area
function area() {
    // parse string to integer
    val = parseInt(document.getElementById("in").value)
    // (pr**2) area 
    //math.pow(4,2)   other method
    r = 3.14 * (val ** 2)
    console.log(r);
    document.getElementById("spy").textContent = r;
}


// multi
function mul() {

    let i = 1, num = 7, multi = 0, output = ""

    while (i <= 10) {
        multi = num * i
        // console.log(i, "*", num, "=", multi);
        // output+=multi+"\n"
        output += i + " x " + num + " = " + multi + "\n"
        i++
    }
    document.getElementById("jack").innerText = output

}


// add
function addo() {
    let i = 2, j = 5;
    let c = i + j;
    console.log(c);
    document.getElementById("add").innerText = c
}


// cube
function cube() {
    let a = 2;
    let i = a ** 3;
    console.log(i);
    // alert("8")
    document.getElementById("spy1").textContent = i;
}

