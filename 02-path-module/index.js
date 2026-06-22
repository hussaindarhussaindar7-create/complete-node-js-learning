import path from "path"

//join two or more files
const fullPath = path.join('/path', 'index.py', 'file.java')
// console.log("files pAth = ",fullPath) 

const absolutePath = path.resolve();

// console.log("we are working in this path =", absolutePath);

// Extension name 

const extname = path.extname('resume.pdf')
console.log("your extension is ", extname)

if(extname === '.pdf'){
    console.log("OKAy")
}else{
    console.log("not matched extensions")
}