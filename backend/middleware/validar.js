module.exports=(req,res,next)=>{
if(!req.body){
return res.send("Error datos vacios");
}
next();
};
