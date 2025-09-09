function getUsers(){
    let users = localStorage.getItem("users");
    if(users){
        users = JSON.parse(users);
    }
    else{
        users = [];
    }
    return users;
}

function signUp(){
    let name = document.getElementById("r-name");
    let email = document.getElementById("r-email");
    let password = document.getElementById("r-password");
    let users = getUsers();

    let user = {
        name: name.value,
        email: email.value,
        password: password.value
    }
    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    name.value = "";
    email.value = "";
    password.value = "";
}

function signIn(){
    let email = document.getElementById("l-email");
    let password = document.getElementById("l-password");
    let users = getUsers();
    let saveUser = {};

    for(let i = 0; i < users.length; i++){
        if(email.value === users[i].email){
            saveUser = users[i];
            break;
        }
    }
    if(saveUser.email){
        if(password.value === saveUser.password){
            alert("Log In Successfully.!");
        }
        else{
            alert("Password is incorrect.!");
        }
    }
    else{
        alert("Email does not exits.!");
    }

    email.value = "";
    password.value = "";
}