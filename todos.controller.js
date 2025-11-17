var fs = require("fs");

function getTodos(req,res){
    fs.readFile("./todos.txt", function(err,data){
        if(err){
            res.send("Error reading todos");
        } else {
            res.send(data.toString());
        }
    });   
}
module.exports = {getTodos};