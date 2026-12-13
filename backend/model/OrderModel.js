const {model}=require("mongoose");

const {OrdersSchema}=require("../Schemas/OrdersSchema.js");

const OrderModel=model("Order",OrdersSchema);

module.exports=OrderModel;