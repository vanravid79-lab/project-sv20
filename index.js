let username;
let Email;
let number;
let date;

let submit = document.getElementById("Submit");

submit.onclick = function () {
    username = document.getElementById("Text").value;
    Email = document.getElementById("Email").value;
    number = document.getElementById("numberphone").value;
    date = document.getElementById("Date").value;

    document.getElementById("docu").innerHTML =
        "Name:" + " " + username
        + "<br>" + "Email:" + Email +
        "<br>" + "Phone Number:" + number + "<br>" + "Date:" + date;
}


