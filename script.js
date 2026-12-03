function checkForm() {
    let name = document.getElementById("nameInput").value;
    let email = document.getElementById("emailInput").value;
    let message = document.getElementById("messageInput").value;

    if (name == "") {
        document.getElementById("result").innerHTML = "Please enter your name.";
    } else if (email == "") {
        document.getElementById("result").innerHTML = "Please enter your email.";
    } else if (message == "") {
        document.getElementById("result").innerHTML = "Please enter a message.";
    } else {
        document.getElementById("result").innerHTML = "All fields are filled in. Nothing was sent.";
    }
}
