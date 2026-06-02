// calling form
let form = document.getElementById("myform")

// submit event base chyth function wrk aavnm
// e means full nmml kodkne full element
form.addEventListener("submit", function (e) {

    // auto save aavndirikan
    e.preventDefault()

    let email = document.getElementById("email").value.trim()
    let password = document.getElementById("pass").value.trim()
    // checkbox check aayon ariyan
    let checks = document.getElementById("checks").checked;

    let error = document.getElementById("error")
    error.innerHTML = ""

    if (email === "") {
        error.innerHTML = "EMAIL IS REQUIRED"
        return
    }

    let emailpattern = /^[^ ]+@[^ ]\.[a-z]{2,3}$/
    if (!email.match(emailpattern)) {
        error.innerHTML = "enter valid email"
    }

    if (password.length < 6) {
        error.innerHTML = "password must be atleast 6 characters"
        return
    }

})