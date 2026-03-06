const ADMIN_EMAIL="maencopra@gmail.com"
const ADMIN_PASSWORD="maenissocool12345"

function openMenu(){
document.getElementById("sidebar").style.left="0"
}

function closeMenu(){
document.getElementById("sidebar").style.left="-260px"
}

function register(){

let username=document.getElementById("username").value
let email=document.getElementById("email").value
let password=document.getElementById("password").value

if(!username||!email||!password){
alert("Fill all fields")
return
}

let users=JSON.parse(localStorage.getItem("users"))||[]

users.push({
username:username,
email:email,
password:password
})

localStorage.setItem("users",JSON.stringify(users))

alert("Account created")

window.location="login.html"

}

function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

if(email===ADMIN_EMAIL && password===ADMIN_PASSWORD){

localStorage.setItem("logged","true")
localStorage.setItem("username","Admin")
localStorage.setItem("admin","true")

alert("Admin logged in")

window.location="index.html"

return
}

let users=JSON.parse(localStorage.getItem("users"))||[]

let found=users.find(u=>u.email===email && u.password===password)

if(found){

localStorage.setItem("logged","true")
localStorage.setItem("username",found.username)
localStorage.setItem("admin","false")

alert("Logged in")

window.location="index.html"

}else{

alert("Wrong email or password")

}

}

function logout(){

localStorage.removeItem("logged")
localStorage.removeItem("username")
localStorage.removeItem("admin")

alert("Logged out")

location.reload()

}

window.onload=function(){

let logged=localStorage.getItem("logged")
let username=localStorage.getItem("username")
let admin=localStorage.getItem("admin")

let userText=document.getElementById("userText")

if(userText){

if(logged==="true"){
userText.innerText="Logged in as: "+username
}else{
userText.innerText="Not logged in"
}

}

if(admin==="true"){
showAdminPanel()
showNotifications()
}

loadLeaderboard()

}

function sendLevel(){

let logged=localStorage.getItem("logged")

if(logged!=="true"){
alert("You must login first")
return
}

let name=document.getElementById("levelname").value
let id=document.getElementById("levelid").value
let creator=document.getElementById("creator").value
let video=document.getElementById("video").value

if(!name||!id||!creator||!video){
alert("Fill all fields")
return
}

let submissions=JSON.parse(localStorage.getItem("submissions"))||[]

submissions.push({
name:name,
id:id,
creator:creator,
video:video
})

localStorage.setItem("submissions",JSON.stringify(submissions))

alert("Level sent to admin!")

}

function showAdminPanel(){

let panel=document.getElementById("adminPanel")

if(panel){
panel.style.display="block"
}

}

function showNotifications(){

let box=document.getElementById("notifications")

if(!box)return

let submissions=JSON.parse(localStorage.getItem("submissions"))||[]

box.innerHTML=""

submissions.forEach((lvl,i)=>{

let div=document.createElement("div")
div.className="notification"

div.innerHTML=`
<b>${lvl.name}</b><br>
ID: ${lvl.id}<br>
Creator: ${lvl.creator}<br>
<a href="${lvl.video}" target="_blank">Watch</a>
<br><br>
<button onclick="approveLevel(${i})">Add Level to Leaderboard</button>
`

box.appendChild(div)

})

}

function approveLevel(index){

let submissions=JSON.parse(localStorage.getItem("submissions"))||[]
let leaderboard=JSON.parse(localStorage.getItem("leaderboard"))||[]

leaderboard.push(submissions[index])

submissions.splice(index,1)

localStorage.setItem("leaderboard",JSON.stringify(leaderboard))
localStorage.setItem("submissions",JSON.stringify(submissions))

alert("Level added to leaderboard")

location.reload()

}

function getYoutubeThumbnail(url){

let id=""

if(url.includes("watch?v=")){
id=url.split("watch?v=")[1]
}

if(id.includes("&")){
id=id.split("&")[0]
}

return "https://img.youtube.com/vi/"+id+"/hqdefault.jpg"

}

function loadLeaderboard(){

let board=document.getElementById("leaderboard")

if(!board)return

board.innerHTML=""

let leaderboard=JSON.parse(localStorage.getItem("leaderboard"))||[]
let admin=localStorage.getItem("admin")

leaderboard.forEach((lvl,i)=>{

let thumb=getYoutubeThumbnail(lvl.video)

let div=document.createElement("div")
div.className="level"

let adminButtons=""

if(admin==="true"){

adminButtons=`
<br>
<button onclick="moveUp(${i})">⬆</button>
<button onclick="moveDown(${i})">⬇</button>
<button onclick="deleteLevel(${i})">Delete</button>
`

}

div.innerHTML=`

<h3>Top ${i+1} - ${lvl.name}</h3>

<img src="${thumb}" width="300"><br>

ID: ${lvl.id}<br>
Creator: ${lvl.creator}<br>

<a href="${lvl.video}" target="_blank">Watch</a>

${adminButtons}

`

board.appendChild(div)

})

}

function moveUp(index){

let leaderboard=JSON.parse(localStorage.getItem("leaderboard"))||[]

if(index===0)return

let temp=leaderboard[index]

leaderboard[index]=leaderboard[index-1]
leaderboard[index-1]=temp

localStorage.setItem("leaderboard",JSON.stringify(leaderboard))

location.reload()

}

function moveDown(index){

let leaderboard=JSON.parse(localStorage.getItem("leaderboard"))||[]

if(index===leaderboard.length-1)return

let temp=leaderboard[index]

leaderboard[index]=leaderboard[index+1]
leaderboard[index+1]=temp

localStorage.setItem("leaderboard",JSON.stringify(leaderboard))

location.reload()

}

function deleteLevel(index){

let leaderboard=JSON.parse(localStorage.getItem("leaderboard"))||[]

leaderboard.splice(index,1)

localStorage.setItem("leaderboard",JSON.stringify(leaderboard))

location.reload()

}