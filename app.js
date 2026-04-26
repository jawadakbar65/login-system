let correctUser = "Jawad";
let correctPass = "1234";

let user = prompt("Enter username");
let pass = prompt("Enter password");

if(user===correctUser && pass===correctPass){
    alert("Login successful");
} else{
    alert("Login not succesful");
}