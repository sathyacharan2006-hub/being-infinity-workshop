//alert("Hello from JS");
var users = [
    {
        'name': "John Doe",
        'gender': "Male",
        'image': "john.png"
    },
    {
        'name': "Jane Doe",
        'gender': "Female",
        'image': "jane.png"
    }
]
var currid=0;
function toggleUser(id){
    currid = 1-currid;
    var username = document.getElementById("user-name");
    var usergender = document.getElementById("user-gender");
    var userimage = document.getElementById("user-image");

    username.innerHTML = users[currid].name;
    usergender.innerHTML = users[currid].gender;
    userimage.src = users[currid].image;
}
function randomUser()
{
    fetch('https://randomuser.me/api/')
    .then(response => response.json())
    .then(data => {
        var user = data.results[0];
        var username = document.getElementById("user-name");
        var usergender = document.getElementById("user-gender");
        var userimage = document.getElementById("user-image");
        username.innerHTML = user.name.first + " " + user.name.last;
        usergender.innerHTML = user.gender;
        userimage.src = user.picture.large;
    });
}