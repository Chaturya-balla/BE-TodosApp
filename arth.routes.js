var express = require("express");
var router = express.Router();

router.get("/add/:n1/:n2",function(req,res){
    var ans = +req.params.n1 + +req.params.n2;
    res.send(`Addition Result:: ${ans}`);
});

router.get("/sub/:n1/:n2",function(req,res){
    var ans = +req.params.n1 - +req.params.n2;
    res.send(`Subtraction Result:: ${ans}`);
});

router.get("/mul/:n1/:n2", function(req,res){
    var ans = +req.params.n1 * +req.params.n2;
    res.send(`Multiplication Result :: ${ans}`);
});

module.exports = router;