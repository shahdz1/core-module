// 1. Write a function that logs the current file path and directory

// function currentPath() {
//     const filePath = __filename;
//     const dir = __dirname;
//     console.log(`path: ${filePath}`)
//     console.log(`dir: ${dir}`)
// }
// currentPath();

// 2. Write a function that takes a file path and returns its file name

// const path = require('node:path')
// function getFileName(filePath) {
//     const fileName = path.basename(filePath);
//     return fileName;
// }
// const file = "core-modules/main.js";
// console.log(getFileName(file));

// 3. Write a function that builds a path from an object

// const path = require('node:path');
// function buildPath(obj) {
//     return path.join(obj.dir, obj.name + obj.ext);
// }
// const result = buildPath({ dir: "/folder", name: "main", ext: ".js" });
// console.log(result);

// 4. Write a function that returns the file extension from a given file path

// const path = require('node:path');
// function getExtension(filePath) {
//     return path.extname(filePath);
// }
// console.log(getExtension("main.js"));

// 5. Write a function that parses a given path and returns its name and ext.

// const path = require('node:path');
// function parsePath(filePath) {
//     const result = {
//         name: path.parse(filePath).name,
//         ext: path.parse(filePath).ext
//     }
//     return result;
// }
// console.log(parsePath("/core-modules/main.js"));

// 6. Write a function that checks whether a given path is absolute

// const path = require('node:path');
// function isAbsolute(filePath) {
//     return path.isAbsolute(filePath);
// }
// console.log(isAbsolute("/core-modules/main.js"));

// 7. Write a function that joins multiple segments

// const path = require('node:path');
// function joinSegments(...segments) {
//     return path.join(...segments);
// }
// console.log(joinSegments("/core-modules", "main.js"));

// 8. Write a function that resolves a relative path to an absolute one.

// const path = require('node:path');
// function resolvePath(filePath) {
//     return path.resolve(filePath);
// }
// console.log(resolvePath("main.js"));

// 9. Write a function that joins two paths.

// const path = require('node:path');
// function twoPaths(filePath1, filePath2) {
//     return path.join(filePath1, filePath2);
// }
// console.log(twoPaths("/core-modules", "main.js"));

// 10. Write a function that deletes a file asynchronously.

// const fs = require('node:fs');
// fs.unlink("small.txt", (err) => {
//     err ? console.log(err) : console.log("success")
// })

// 11. Write a function that creates a folder synchronously

// const fs = require('node:fs');
// function createFolder() {
//     fs.mkdirSync('test2' , {recursive: true});
//     console.log('Success');
// }

// createFolder();

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.

// const EventEmitter = require('node:events');
// const emitter = new EventEmitter();
// emitter.on('start', () => {
//     console.log("Welcome event triggered!")
// })
// emitter.emit('start');

// 13. Emit a custom "login" event with a username parameter.

// const EventEmitter = require('node:events');
// const emitter = new EventEmitter();
// emitter.on('login', (userName) => {
//     console.log(`User logged in:${userName}`)
// })
// emitter.emit('login', 'shahd')

// 14. Read a file synchronously and log its contents

// const fs = require('node:fs')
// const data = fs.readFileSync('small.txt', 'utf-8');
// console.log(data);

// 15. Write asynchronously to a file.

// const fs = require('node:fs')
// fs.writeFile('small.txt', "hi", { encoding: 'utf-8' }, (err) => {
//     err ? console.log(err) : console.log("success")
// });

// 16. Check if a directory exists.

// const fs = require('node:fs')
// console.log(fs.existsSync('test2'))

// 17. Write a function that returns the OS platform and CPU architecture

// const os = require('node:os');
// function getOSInfo() {
//     return `Platform: ${os.platform}, Arch:${os.arch}`
// }
// console.log(getOSInfo())

// 18. Use a readable stream to read a file in chunks and log each chunk

// const fs = require('node:fs');
// const readable = fs.createReadStream('small.txt', {
//     highWaterMark: 4,
//     encoding:"utf-8"
// })
// readable.on("data" , (chunck) =>{
//     console.log(chunck)
// })

// 19. Use readable and writable streams to copy content from one file to another

// const fs = require('node:fs');
// const writable = fs.createWriteStream('copy.txt')
// const readable = fs.createReadStream('small.txt', {
//     highWaterMark: 4,
//     encoding: "utf-8"
// })
// readable.on("data", (chunck) => {
//     console.log(chunck)
//     writable.write(chunck)
// })
// readable.on("end", () => {
//     console.log("File copied using streams");
//     writable.end();
// });

// 20. Create a pipeline that reads a file, compresses it, and writes it to another file.

// const fs = require("node:fs");
// const zlib = require("node:zlib");
// const readable = fs.createReadStream("data.txt");
// const writeable = fs.createWriteStream("data.txt.gz");
// const gzip = zlib.createGzip();

// readable.pipe(gzip).pipe(writeable);

///////////////////////////////////////////////////

// ============ Part2: Simple CRUD Operations Using HTTP ==============


const fs = require('node:fs');
const http = require('node:http');
const PORT = 3000;
const server = http.createServer((req, res) => {
    if (req.url === "/user" && req.method === "GET") {
        const users = fs.createReadStream('user.json', "utf-8")
        res.writeHead(200, { 'Content-Type': 'application/json' })
        users.pipe(res);
    }
    else if (req.url === "/user" && req.method === "POST") {
        let body = "";
        req.on("data", (chunck) => {
            body += chunck;
        })
        req.on("end", () => {
            const { name, age, email } = JSON.parse(body)
            const users = JSON.parse(fs.readFileSync('user.json', 'utf-8'));
            const existEmail = Object.values(users).find(user => user.email === email);
            if (existEmail) {
                res.writeHead(404, { 'Content-Type': 'application/json' })
                res.write(JSON.stringify({ message: "Email already exists" }))
                res.end()
            }
            else {
                const id = Object.keys(users).length + 1
                users[id] = {
                    name,
                    age,
                    email
                }
                fs.writeFile("user.json", JSON.stringify(users), (err) => {
                    if (err) {
                        res.writeHead(404, { 'Content-Type': 'application/json' });
                        return res.end("can't save user");
                    }

                    res.writeHead(201, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ message: "done", user: users[id] }));
                }
                )
            }
        })
    }
    else if (req.url.startsWith("/user/") && req.method === "PATCH") {
        const id = req.url.split('/')[2];
        let body = '';
        req.on('data', (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            const { name, age, email } = JSON.parse(body);
            const users = JSON.parse(fs.readFileSync('user.json', 'utf8'));
            const existEmail = Object.values(users).find(user => user.email === email);
            if (!users[id]) {
                res.writeHead(404, { 'Content-Type': 'application/json' })
                return res.end("user not found")
            }
            if (existEmail && existEmail !== users[id]) {
                res.writeHead(404, { 'Content-Type': 'application/json' })
                res.write(JSON.stringify({ message: "Email already exists" }))
                return res.end()
            }
            users[id] = {
                ...users[id],
                name: name ?? users[id].name,
                age: age ?? users[id].age,
                email: email ?? users[id].email
            }

            fs.writeFile("user.json", JSON.stringify(users), (err) => {
                if (err) {
                    res.writeHead(404, { 'Content-Type': 'application/json' });
                    return res.end("can't update user");
                }

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: "User updated successfully", user: users[id] }));
            }
            )
        })

    }
    else if (req.url.startsWith("/user") && req.method === "DELETE") {
        const id = req.url.split("/")[2]
        const users = JSON.parse(fs.readFileSync("user.json", "utf-8"))
        if (!users[id]) {
            res.writeHead(404, { 'Content-Type': 'application/json' })
            return res.end("user not found")
        }
        delete users[id];
        fs.writeFile("user.json", JSON.stringify(users), (err) => {
            if (err) {
                res.writeHead(404, { "content-type": "application/json" })
                return res.end("can't delete user");
            }
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: "User deleted successfully", user: users[id] }))

        })
    }
    else if (req.url.startsWith("/user") && req.method === "GET") {
        const id = req.url.split("/")[2]
        const users = JSON.parse(fs.readFileSync("user.json", "utf-8"))
        if (!users[id]) {
            res.writeHead(404, { "content-type": "application/json" })
            return res.end("user not found")
        }
        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify(users[id]))
    }
})



server.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})



