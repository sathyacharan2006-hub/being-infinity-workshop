//alert("Hello from Js");


var users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Smith",
        "gender": "Female",
        "image": "jane.png"
    }
];



var curId = 0;

function toggleuser(){
    curId = 1-curId;

    var userName = document.getElementById("username");
    var userGender = document.getElementById("user-gender");
    var userImage = document.getElementById("user-image");

    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].gender;
    userImage.src = users[curId].image;
}