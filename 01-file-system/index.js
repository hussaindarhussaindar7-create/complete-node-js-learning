import { readFile, writeFile, appendFile, mkdir} from  "fs/promises"

//Read File Content
const read_file = async (fileName) => {
    const data = await readFile(fileName, "utf-8");
    console.log(data);
};

// read_file('sample.txt');

//Create File 
const create_file = async (fileName, content) => {
    await writeFile(fileName, content)
    console.log("File created successfully....!")
};

// create_file('hussain.txt', "Hi I am Hussain Dar ");

//add content by append
const append_file = async (fileName, content) => {
    await appendFile (fileName, content);
    console.log("extra content is added successfully...!");
};

// append_file('hussain.txt', "my name is ....?");

//Make the folder || directory
const create_dir = async (dir) => {
    await mkdir(dir,{recursive:true});
    console.log("heloo")
};

create_dir('src/components/java')