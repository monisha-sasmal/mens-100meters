const express = require ('express');
const router=new express.Router();
const MensRanking=require("../models/mens")

// we will handle post request
router.post("/mens",async(req,resp)=>{

try{
const addingMensRecords = new MensRanking(req.body)
console.log(req.body)
const insertMens = await addingMensRecords.save()
resp. status(201).send(insertMens);
}catch(e){
resp. status(400).send(e);
}

})
router.get("/mens",async(req,resp)=>{

try{
const getMens = await MensRanking.find({}).sort({"ranking":1})
resp.send(getMens);
}catch(e){
resp. status(400).send(e);
}

})
// we will handle get req individual
router.get("/mens/:id",async(req,resp)=>{

try{
const _id=req.params.id;
const getMen = await MensRanking.findById({_id})
resp.send(getMen);
}catch(e){
resp. status(400).send(e);
}

})
// we will handle patch req individual
router.patch("/mens/:id",async(req,resp)=>{

try{
const _id=req.params.id;
const getMen = await MensRanking.findByIdAndUpdate(_id,req.body,{
    new:true
});
resp.send(getMen);
}catch(e){
resp. status(500).send(e);
}

})
// we will handle delete req individual
router.delete("/mens/:id",async(req,resp)=>{

try{

const getMen = await MensRanking.findByIdAndDelete(req.params.id);
resp.send(getMen);
}catch(e){
resp. status(500).send(e);
}

})
module.exports=router;