// Assignment 2

const path = require("path");
const fs = require("fs");
const os = require("os");
const EventEmitter = require("events");
const zlib = require("zlib");
const { pipeline } = require("stream");

// ===================== Part 1: Node.js Core Modules (10 Grades) =====================

//#region Q1
// Write a function that logs the current file path and directory. (0.5 Grade)
// Output Example: {File: "/home/user/project/index.js", Dir: "/home/user/project"}

function logFileInfo(){
    console.log({ File: __filename, Dir: __dirname });
}
// logFileInfo();

//#endregion

//#region Q2
// Write a function that takes a file path and returns its file name. (0.5 Grade)
// Input Example: /user/files/report.pdf
// Output Example: "report.pdf"

function getFileName(filePath){
    return path.basename(filePath);
}
// console.log(getFileName("/user/files/report.pdf"));

//#endregion

//#region Q3
// Write a function that builds a path from an object. (0.5 Grade)
// Input Example: { dir: "/folder", name: "app", ext: ".js" }
// Output Example: "/folder/app.js"

function buildPath(obj){
    return path.format(obj);
}
// console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

//#endregion

//#region Q4
// Write a function that returns the file extension from a given file path. (0.5 Grade)
// Input Example: "/docs/readme.md"
// Output Example: ".md"

function getExtension(filePath){
    return path.extname(filePath);
}
// console.log(getExtension("/docs/readme.md"));

//#endregion

//#region Q5
// Write a function that parses a given path and returns its name and ext. (0.5 Grade)
// Input Example: /home/app/main.js
// Output Example: { Name: "main", Ext: ".js" }

function parsePath(filePath){
    let parsed = path.parse(filePath);
    return { Name: parsed.name, Ext: parsed.ext };
}
// console.log(parsePath("/home/app/main.js"));

//#endregion

//#region Q6
// Write a function that checks whether a given path is absolute. (0.5 Grade)
// Input Example: /home/user/file.txt
// Output Example: true

function isAbsolutePath(filePath){
    return path.isAbsolute(filePath);
}
// console.log(isAbsolutePath("/home/user/file.txt"));

//#endregion

//#region Q7
// Write a function that joins multiple segments. (0.5 Grade)
// Input: "src", "components", "App.js"
// Output Example: src/components/App.js

function joinSegments(...segments){
    return path.join(...segments);
}
// console.log(joinSegments("src", "components", "App.js"));

//#endregion

//#region Q8
// Write a function that resolves a relative path to an absolute one. (0.5 Grade)
// Input Example: ./index.js
// Output Example: /home/user/project/src/index.js

function toAbsolute(relativePath){
    return path.resolve(relativePath);
}
// console.log(toAbsolute("./index.js"));

//#endregion

//#region Q9
// Write a function that joins two paths. (0.5 Grade)
// Input Example: /folder1, folder2/file.txt
// Output Example: /folder1/folder2/file.txt

function joinTwoPaths(path1, path2){
    return path.join(path1, path2);
}
// console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

//#endregion

//#region Q10
// Write a function that deletes a file asynchronously. (0.5 Grade)
// Input Example: /path/to/file.txt
// Output Example: The file.txt is deleted.

function deleteFile(filePath){
    fs.unlink(filePath, (err) => {
        if(err)
            return console.log(err.message);
        console.log(`The ${path.basename(filePath)} is deleted.`);
    });
}
// deleteFile("./file.txt");

//#endregion

//#region Q11
// Write a function that creates a folder synchronously. (0.5 Grade)
// Output Example: "Success"

function createFolder(folderPath){
    fs.mkdirSync(folderPath, { recursive: true });
    return "Success";
}
// console.log(createFolder("./newFolder"));

//#endregion

//#region Q12
// Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
// Output Example: Welcome event triggered!

let emitter = new EventEmitter();

emitter.on("start", () => {
    console.log("Welcome event triggered!");
});
// emitter.emit("start");

//#endregion

//#region Q13
// Emit a custom "login" event with a username parameter. (0.5 Grade)
// Input Example: "Ahmed"
// Output Example: "User logged in: Ahmed"

emitter.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});
// emitter.emit("login", "Ahmed");

//#endregion

//#region Q14
// Read a file synchronously and log its contents. (0.5 Grade)
// Input Example: "./notes.txt"
// Output Example: the file content => "This is a note."

function readFile(filePath){
    let content = fs.readFileSync(filePath, "utf-8");
    console.log(content);
}
// readFile("./notes.txt");

//#endregion

//#region Q15
// Write asynchronously to a file. (0.5 Grade)
// Input: path: "./async.txt", content: "Async save"

function writeFileAsync(filePath, content){
    fs.writeFile(filePath, content, (err) => {
        if(err)
            return console.log(err.message);
        console.log("Saved");
    });
}
// writeFileAsync("./async.txt", "Async save");

//#endregion

//#region Q16
// Check if a directory exists. (0.5 Grade)
// Input Example: "./notes.txt"
// Output Example: true

function isExists(dirPath){
    return fs.existsSync(dirPath);
}
// console.log(isExists("./notes.txt"));

//#endregion

//#region Q17
// Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// Output Example: {Platform: "win32", Arch: "x64"}

function getOsInfo(){
    return { Platform: os.platform(), Arch: os.arch() };
}
// console.log(getOsInfo());

//#endregion

//#region Q18
// Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
// Input Example: "./big.txt"
// Output Example: log each chunk

function readChunks(filePath){
    let readStream = fs.createReadStream(filePath, "utf-8");
    readStream.on("data", (chunk) => {
        console.log(chunk);
    });
}
// readChunks("./big.txt");

//#endregion

//#region Q19
// Use readable and writable streams to copy content from one file to another. (0.5 Grade)
// Input Example: "./source.txt", "./dest.txt"
// Output Example: File copied using streams

function copyFile(source, dest){
    let readStream = fs.createReadStream(source);
    let writeStream = fs.createWriteStream(dest);
    readStream.pipe(writeStream);
    writeStream.on("finish", () => {
        console.log("File copied using streams");
    });
}
// copyFile("./source.txt", "./dest.txt");

//#endregion

//#region Q20
// Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
// Input Example: "./data.txt", "./data.txt.gz"

function compressFile(source, dest){
    pipeline(fs.createReadStream(source), zlib.createGzip(), fs.createWriteStream(dest), (err) => {
        if(err)
            return console.log(err.message);
        console.log("File compressed");
    });
}
// compressFile("./data.txt", "./data.txt.gz");

//#endregion
