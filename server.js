const http = require("http")
const PORT = 3003
const url = require("url")
const fs = require("fs")
const { MongoClient, ObjectId } = require("mongodb") 
const client = new MongoClient("mongodb://127.0.0.1:27017/")


const server = http.createServer(async (req,res) => {
    const path = url.parse(req.url).pathname

    const db = client.db("NodeProject");
    const collection = db.collection("Users");

    const urlparam = url.parse(req.url,true)
    const query = urlparam.query

    if(path == "/"){
        res.writeHead(200,{"content-type":"text/html"})
        res.end(fs.readFileSync("./home.html"))
    }if(path == "/home.css"){
        res.writeHead(200,{"content-type":"text/css"})
        res.end(fs.readFileSync("./home.css"))
    }if(path == "/home.js"){
        res.writeHead(200,{"content-type":"text/js"})
        res.end(fs.readFileSync("./home.js"))
    }

    if(path == "/register" && req.method == "POST"){
        let body = ``;

        req.on("data",(chunks) => {
            body += chunks.toString();
            console.log(body);
        });

        req.on("end",() => {
            const objectData = JSON.parse(body);

            const create = collection.insertOne(objectData);
            console.log(objectData);

            if(create) {
                res.writeHead(200, {"content-type" : "text/plain"});
                res.end("success");
            }else{
                res.writeHead(500, {"content-type" : "text/plain"});
                res.end("something went wrong");
            }
        });

    }
})
server.listen(PORT,()=>{
    console.log(`server created at http://localhost:${PORT}`);
})
