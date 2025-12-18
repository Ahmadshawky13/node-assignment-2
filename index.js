// function path() {
//   let currPath = {
//     File: __filename,
//     Dir: __dirname
//   };

//   console.log(currPath);
// }

// path();


// ------------------------------------


// function getFileName(filePath) {
    // let path = require("path");
//   return path.basename(filePath);
// }


// console.log(getFileName("/user/files/report.pdf")); 

// ------------------------------------


// function objPath(obj) {
    // let path = require("path");
//   return path.format(obj);
// }
// console.log(objPath({ dir: "/folder", name: "app", ext: ".js" }));

// ------------------------------------

// function getFileExt(filePath) {
    // let path = require("path");
//   return path.extname(filePath);
// }
// console.log(getFileExt("/docs/readme.md"));
// ------------------------------------


// function parsePath(filePath) {
//     let path = require("path");
//   let parsed = path.parse(filePath);
//   return {
//     Name: parsed.name,
//     Ext: parsed.ext
//   };
// }
// console.log(parsePath("/home/app/main.js"));
// ------------------------------------


// function isAbsolutePath(filePath) {
//     let path = require("path");
//   return path.isAbsolute(filePath);
// }
// console.log(isAbsolutePath("/home/user/file.txt"));
// ------------------------------------


// function joinSegments(...segments) {
//     let path = require("path");
//   return path.join(...segments);
// }
// console.log(joinSegments("src", "components", "App.js"));
// // ------------------------------------


// function resolvePath(relativePath) {
//     let path = require("path");
//     return path.resolve(relativePath);
// }
// console.log(resolvePath("./index.js"));
// // ------------------------------------

// function joinPaths(path1, path2) {
//   if (path1.endsWith('/')) {
//     path1 = path1.slice(0, -1);
//   }
//   if (path2.startsWith('/')) {
//     path2 = path2.slice(1);
//   }
//   return path1 + '/' + path2;
// }
// console.log(joinPaths("/folder1", "folder2/file.txt"));

// // ------------------------------------

// const fs = require("fs");
// const path = require("path");


// // ------------------------------------


// const fs = require("fs");
// const path = require("path");

// function deleteFileAsync(filePath) {
//   fs.unlink(filePath, (err) => {
//     if (err) return console.error(err);

//     const fileName = path.basename(filePath);
//     console.log(`The ${fileName} is deleted.`);
//   });
// }
// deleteFileAsync("for Q 10.txt");

// // ------------------------------------


// const fs = require("fs");

// function createFolderSync(folderPath) {
//   fs.mkdirSync(folderPath);
//   console.log("Success");
// }


// createFolderSync("for Q 11 folder");

// // ------------------------------------

// const EventEmitter = require("events");

// const emitter = new EventEmitter();

// emitter.on("start", () => {
//   console.log("Welcome event triggered!");
// });

// emitter.emit("start");

// // ------------------------------------

// const EventEmitter = require("events");

// const emitter = new EventEmitter();

// emitter.on("login", (username) => {
//   console.log(`User logged in: ${username}`);
// });

// emitter.emit("login", "Ahmed");
// // ------------------------------------

// const fs = require("fs");

// function readFileSync(filePath) {
//   try {
//     const data = fs.readFileSync(filePath, "utf8");
//     console.log(`The file content => "${data}"`);
//   } catch (err) {
//     console.error("Error reading file:", err.message);
//   }
// }

// readFileSync("./Q14 notes.txt");
// // ------------------------------------

// const fs = require("fs");

// function writeFileAsync(filePath, content) {
//   fs.writeFile(filePath, content, "utf8", (err) => {
//     if (err) {
//       console.error("Error writing file:", err.message);
//       return;
//     }
//     console.log(`Content saved to ${filePath}`);
//   });
// }

// writeFileAsync("./Q15 async.txt", "Async save");
// // ------------------------------------

// const fs = require("fs");

// function checkPathExists(pathToCheck) {
//   const exists = fs.existsSync(pathToCheck);
//   console.log(exists);
//   return exists;
// }

// checkPathExists("./Q14 notes.txt"); 

// // ------------------------------------

// const os = require("os");

// function getSystemInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }

// console.log(getSystemInfo()); 

