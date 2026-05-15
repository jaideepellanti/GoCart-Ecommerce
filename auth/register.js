const registerForm = document.getElementById(
    "registerForm"
);

registerForm.addEventListener(
    "submit",
    registerUser
);

function registerUser(event){

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const mobile =
        document.getElementById("mobile").value;

    const users =
        JSON.parse(localStorage.getItem("users"))
        || [];

    const alreadyExists = users.find((user) => {

        return user.email === email;
    });

    if(alreadyExists){

        alert("User already exists");

        return;
    }

    const newUser = {
        name,
        email,
        password,
        mobile
    };

    users.push(newUser);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Registration successful");

    window.location.href =
        "./login.html";
}