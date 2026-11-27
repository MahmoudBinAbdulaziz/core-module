// Assignment 2 - Part 2

// ===================== Part 2: Simple CRUD Operations Using HTTP (5 Grades) =====================
// - For all the following APIs, you must use the fs module to read and write data from a JSON file (users.json).
// - Do not store or manage data using arrays.

const http = require("http");
const fs = require("fs");
const path = require("path");

const usersPath = path.join(__dirname, "users.json");

function readUsers(){
    return JSON.parse(fs.readFileSync(usersPath, "utf-8"));
}

function writeUsers(users){
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
}

function sendJson(res, status, data){
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
}

function getBody(req, res, callback){
    let data = "";
    req.on("data", (chunk) => {
        data += chunk;
    });
    req.on("end", () => {
        let body;
        try{
            body = JSON.parse(data);
        }catch(err){
            return sendJson(res, 400, { message: "Invalid JSON" });
        }
        callback(body);
    });
}

//#region API 1 - Add User
// Create an API that adds a new user to your users stored in a JSON file. (1 Grade)
// (ensure that the email of the new user doesn't exist before)
// URL: POST /user
//
// Input:  { "name": "User 1", "age": 27, "email": "user@email.com" }
// Output: { "message": "User added successfully." }
//
// Input:  { "name": "User 2", "age": 30, "email": "user@email.com" }
// Output: { "message": "Email already exists." }

function addUser(req, res){
    getBody(req, res, (body) => {
        let { name, age, email } = body;
        let users = readUsers();
        if(users.find(user => user.email == email))
            return sendJson(res, 409, { message: "Email already exists." });

        let id = users.length ? users[users.length - 1].id + 1 : 1;
        users.push({ id, name, age, email });
        writeUsers(users);
        sendJson(res, 201, { message: "User added successfully." });
    });
}

//#endregion

//#region API 2 - Update User
// Create an API that updates an existing user's name, age, or email by their ID.
// The user ID should be retrieved from the URL. (1 Grade)
// Note: Remember to update the corresponding values in the JSON file
// URL: PATCH /user/id
//
// Input:  { "age": 30 }
// Output: { "message": "User age updated successfully." }
//
// Input:  /user/99
// Output: { "message": "User ID not found." }

function updateUser(req, res, id){
    getBody(req, res, (body) => {
        let users = readUsers();
        let user = users.find(user => user.id == id);
        if(!user)
            return sendJson(res, 404, { message: "User ID not found." });

        if(body.name) user.name = body.name;
        if(body.age) user.age = body.age;
        if(body.email) user.email = body.email;
        writeUsers(users);
        sendJson(res, 200, { message: `User ${Object.keys(body).join(", ")} updated successfully.` });
    });
}

//#endregion

//#region API 3 - Delete User
// Create an API that deletes a User by ID. The user id should be retrieved from the URL. (1 Grade)
// Note: Remember to delete the user from the file
// URL: DELETE /user/id
//
// Input:  /user/1
// Output: { "message": "User deleted successfully." }
//
// Input:  /user/99
// Output: { "message": "User ID not found." }

function deleteUser(res, id){
    let users = readUsers();
    let user = users.find(user => user.id == id);
    if(!user)
        return sendJson(res, 404, { message: "User ID not found." });

    users = users.filter(user => user.id != id);
    writeUsers(users);
    sendJson(res, 200, { message: "User deleted successfully." });
}

//#endregion

//#region API 4 - Get All Users
// Create an API that gets all users from the JSON file. (1 Grade)
// URL: GET /user
//
// Input:  -
// Output: [ { "id": 1, "name": "User 1", "age": 27, "email": "user@email.com" } ]

function getAllUsers(res){
    sendJson(res, 200, readUsers());
}

//#endregion

//#region API 5 - Get User By ID
// Create an API that gets User by ID. (1 Grade)
// URL: GET /user/:id
//
// Input:  /user/1
// Output: { "id": 1, "name": "User 1", "age": 27, "email": "user@email.com" }
//
// Input:  /user/99
// Output: { "message": "User not found." }

function getUserById(res, id){
    let user = readUsers().find(user => user.id == id);
    if(!user)
        return sendJson(res, 404, { message: "User not found." });
    sendJson(res, 200, user);
}

//#endregion

const server = http.createServer((req, res) => {
    let { method, url } = req;
    let id = url.split("/")[2];

    if(method == "POST" && url == "/user")
        addUser(req, res);
    else if(method == "GET" && url == "/user")
        getAllUsers(res);
    else if(method == "GET" && url.startsWith("/user/"))
        getUserById(res, id);
    else if(method == "PATCH" && url.startsWith("/user/"))
        updateUser(req, res, id);
    else if(method == "DELETE" && url.startsWith("/user/"))
        deleteUser(res, id);
    else
        sendJson(res, 404, { message: "Route not found" });
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});
