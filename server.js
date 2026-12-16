var express = require("express");
var app = express();
var port = process.env.PORT || 8000;

app.use(express.static("frontend"));

var users = [
    {
        "id": 1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "id": 2,
        "name": "Jane Smith",
        "gender": "Female",
        "image": "jane.png"
    }
];

app.get("/api/users", function(req, res) {
    return res.status(200).json(users);
});

app.listen(port, function() {
    console.log("Server is running on port:http://localhost:" + port);
});
