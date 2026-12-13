const {model}=require("mongoose");

const {HoldingSchema}=require("../Schemas/HoldingSchemas.js");

const HoldingsModel=model("holding",HoldingSchema);

module.exports=HoldingsModel;