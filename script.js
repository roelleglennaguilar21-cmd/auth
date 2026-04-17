// SHOW PASSWORD FUNCTION
const showPass = document.getElementById("showPass");
const password = document.getElementById("password");

if(showPass){
showPass.addEventListener("change",function(){
password.type = this.checked ? "text" : "password";
});
}

// REGISTER SYSTEM
const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

localStorage.setItem("username",username);
localStorage.setItem("password",password);

alert("Registration Successful");

window.location.href="login.html";

});

}

// LOGIN SYSTEM
const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

const storedUser = localStorage.getItem("username");
const storedPass = localStorage.getItem("password");

if(username === storedUser && password === storedPass){

alert("Login Successful");

window.location.href="index.html";

}else{

alert("Invalid Username or Password");

}

});

}

function handleCredentialResponse(response){

const user = parseJwt(response.credential);

localStorage.setItem("username",user.name);
localStorage.setItem("email",user.email);

alert("Google Login Successful: " + user.name);

window.location.href="index.html";

}

function parseJwt(token){

var base64Url = token.split('.')[1];
var base64 = base64Url.replace(/-/g,'+').replace(/_/g,'/');
var jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c){
return '%'+('00'+c.charCodeAt(0).toString(16)).slice(-2);
}).join(''));

return JSON.parse(jsonPayload);

}