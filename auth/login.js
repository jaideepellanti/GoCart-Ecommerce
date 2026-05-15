const loginForm = document.getElementById(
    "loginForm"
);

loginForm.addEventListener(
    "submit",
    loginUser
);

function loginUser(event){

    event.preventDefault();

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const users =
        JSON.parse(localStorage.getItem("users"))
        || [];

    const validUser = users.find((user) => {

        return (
            user.email === email &&
            user.password === password
        );
    });

    if(validUser){

        alert("Login successful");

        window.location.href =
            "../home/home.html";
    }

    else{

        alert("Invalid email or password");
    }
}