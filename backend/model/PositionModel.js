const {model}=require("mongoose");

const {PositionsSchema}=require("../Schemas/PositionsSchema.js");

const PositionModel=new model("Position",PositionsSchema);

module.exports=PositionModel;