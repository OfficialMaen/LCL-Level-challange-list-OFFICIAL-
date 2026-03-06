function login(){

let username = document.getElementById("username").value
let password = document.getElementById("password").value
let status = document.getElementById("status")

if(username === "" || password === ""){
status.innerText = "❌ Enter username and password"
return
}

let user = {
username: username,
password: password
}

localStorage.setItem("user", JSON.stringify(user))

status.innerText = "✅ Logged in!"

setTimeout(() => {

window.location = "index.html"

},1000)

}