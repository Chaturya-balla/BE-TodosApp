var express = require("express");
var app = express();
var bodyParser = require("body-parser");
var cors = require("cors");
var fs = require("fs");
var jwt = require("jsonwebtoken");

app.use(cors());

app.use(express.static(__dirname + "/general"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post("/login", function(req,res){
console.log(req.body);
var token = jwt.sign(req.body,"secret keyyy");
res.send({token, username:req.body.username});
});

app.get("/addTodo",function(req,res){
 console.log(req.query);
 res.send("Todo added"); 
});

function checkToken(req,res,next){
    console.log(req.headers);
    if(req.headers?.token) {
        var d = jwt.verify(req.headers.token,"secret keyyy");
        if(d){
            next();
        }
        else{
            res.send({msg: "Invalid"});
        }
    }
    else{
            res.send({msg: "Invalid"});
    }
}

app.get("/getTodosByUser/:user", checkToken, function(req,res){
    var f1 = JSON.parse(fs.readFileSync("todos.txt").toString());
    var filteredData = f1.filter(function (todo){
        return todo && todo.user === req.params.user;
    });
    res.json(filteredData);
});

app.get("/getAllTodos", function(req,res){
    var f1 = JSON.parse(fs.readFileSync("todos.txt").toString());
    res.json(f1);
});

app.post("/addTodo",function(req,res){
    console.log(req.body);
    var f1 = JSON.parse(fs.readFileSync("todos.txt").toString());
    f1.push(req.body);
    fs.writeFileSync("todos.txt",JSON.stringify(f1));
    res.send("Todo added via post");
});

const checklist =[ authenticate, authorize1];

function authenticate(req,res,next){
    console.log("Authentication done");
    next();
}

function authorize1(req,res,next){
    console.log("Authorization done");
    next();
}
app.get("/getMovieById/:m1", checklist, function(req,res){
  res.send("Here is your movie");
});

app.listen(3000);