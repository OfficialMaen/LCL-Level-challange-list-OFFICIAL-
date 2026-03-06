function register(){

let email=document.getElementById("email").value

let username=email.split("@")[0]

let user={
email:email,
username:username
}

localStorage.setItem("user",JSON.stringify(user))

alert("Account created!")

window.location="index.html"

}