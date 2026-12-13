require("dotenv").config();
const express=require("express");
const app=express();
const mongoose=require("mongoose");
const bodyParser=require('body-parser');
const cors=require('cors');
const session=require("express-session");
const passport=require('passport');
const User=require("./model/User.js");
const cookieparser = require("cookie-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieparser());
app.use(bodyParser.json());
const PORT=process.env.PORT || 3002;
const URL=process.env.MONGO_URL;
const SECRET_KEY = process.env.SECRET_KEY || "zerodha_secret_123";
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL || "http://localhost:5173",
      process.env.DASHBOARD_URL || "http://localhost:3000",
    ],
    credentials: true,
  })
);

const isProduction = process.env.NODE_ENV === "production";

res.cookie("token", token, {
  httpOnly: true,
  secure: isProduction,                    // Production (HTTPS) mein true, local mein false
  sameSite: isProduction ? "none" : "lax", // Cross-domain (Render <-> Vercel) ke liye "none" zaroori
});

// 3. Logout ke res.clearCookie() mein bhi same options rakhein
res.clearCookie("token", {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
});

app.get("/cleanDatabase",async(req,res)=>{
    await PositionModel.deleteMany({});
    res.send("dataBase clear");
})

app.get("/allHoldings",async(req,res)=>{
    let allHoldings=await HoldingModel.find({});
    res.json(allHoldings);
})

app.get("/allPosition",async(req,res)=>{
    let allPosition=await PositionModel.find({});
    res.json(allPosition);
})

app.post("/newOrder",async(req,res)=>{
    let newOrder=new OrderModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
    });

    newOrder.save();
    res.send("order saved");
})

app.get("/addPosition",async(req,res)=>{
    let tempPosition=[
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
  {
    product: "CNC",
    name: "JUBLFOOD",
    qty: 1,
    avg: 3124.75,
    price: 3082.65,
    net: "+10.04%",
    day: "-1.35%",
    isLoss: true,
  },
];
   tempPosition.forEach((item)=>{
    let newPosition= new PositionModel({
        product: item.product,
        name: item.name,
        qty: item.qty,
        avg: item.avg,
        price: item.price,
        net:item.net,
        day: item.day,
        isLoss: item.isLoss,
    })
    newPosition.save();
   })
   res.send("done baby position ka bhi done")


})

app.get("/addHoldings", async(req,res)=>{
    let tempHoldings=[
  {
    name: "BHARTIARTL",
    qty: 2,
    avg: 538.05,
    price: 541.15,
    net: "+0.58%",
    day: "+2.99%",
  },
  {
    name: "HDFCBANK",
    qty: 2,
    avg: 1383.4,
    price: 1522.35,
    net: "+10.04%",
    day: "+0.11%",
  },
  {
    name: "HINDUNILVR",
    qty: 1,
    avg: 2335.85,
    price: 2417.4,
    net: "+3.49%",
    day: "+0.21%",
  },
  {
    name: "INFY",
    qty: 1,
    avg: 1350.5,
    price: 1555.45,
    net: "+15.18%",
    day: "-1.60%",
    isLoss: true,
  },
  {
    name: "ITC",
    qty: 5,
    avg: 202.0,
    price: 207.9,
    net: "+2.92%",
    day: "+0.80%",
  },
  {
    name: "KPITTECH",
    qty: 5,
    avg: 250.3,
    price: 266.45,
    net: "+6.45%",
    day: "+3.54%",
  },
  {
    name: "M&M",
    qty: 2,
    avg: 809.9,
    price: 779.8,
    net: "-3.72%",
    day: "-0.01%",
    isLoss: true,
  },
  {
    name: "RELIANCE",
    qty: 1,
    avg: 2193.7,
    price: 2112.4,
    net: "-3.71%",
    day: "+1.44%",
  },
  {
    name: "SBIN",
    qty: 4,
    avg: 324.35,
    price: 430.2,
    net: "+32.63%",
    day: "-0.34%",
    isLoss: true,
  },
  {
    name: "SGBMAY29",
    qty: 2,
    avg: 4727.0,
    price: 4719.0,
    net: "-0.17%",
    day: "+0.15%",
  },
  {
    name: "TATAPOWER",
    qty: 5,
    avg: 104.2,
    price: 124.15,
    net: "+19.15%",
    day: "-0.24%",
    isLoss: true,
  },
  {
    name: "TCS",
    qty: 1,
    avg: 3041.7,
    price: 3194.8,
    net: "+5.03%",
    day: "-0.25%",
    isLoss: true,
  },
  {
    name: "WIPRO",
    qty: 4,
    avg: 489.3,
    price: 577.75,
    net: "+18.08%",
    day: "+0.32%",
  },
];
    tempHoldings.forEach((item)=>{
        let newHolding=new HoldingModel({
            name: item.name,
            qty: item.qty,
            avg: item.avg,
            price: item.price,
            net: item.net,
            day: item.day,
        })
        newHolding.save();
    });
    res.send("Done!");
})

// signup
app.post("/signup",async(req,res)=>{
  try{
    let{username,email,password}=req.body;

    const existingUser=await User.findOne({email});
    if(existingUser){
      return res.status(400).json({success:false,message:"email already registered"});
    }
    const hashedPassword= await bcrypt.hash(password,10);
    // naya user save kariyee

    const newUser=new User({
      username,
      email,
      password: hashedPassword,
    })

    await newUser.save();
    const token = jwt.sign({ id: newUser._id, username: newUser.username },SECRET_KEY, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // Localhost par false, production HTTPS par true
    });
    res.status(201).json({ success: true, message: "Signup successful!" });
  }catch(e){
    res.status(500).json({ success: false, message: "Server error during signup" });
  }
});

// login wala part
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // User dhundhein
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    // Password match karein
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    // JWT Token generate karein aur cookie mein daalein
    const token = jwt.sign({ id: user._id, username: user.username },SECRET_KEY, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    res.status(200).json({ success: true, message: "Login successful!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error during login" });
  }
});
// 4. VERIFY USER ROUTE (Dashboard check karega ki user logged-in hai ya nahi)
app.get("/verify-user", (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ authenticated: false });
  }

  try {
    const decoded = jwt.verify(token,SECRET_KEY);
    return res.status(200).json({ authenticated: true, user: decoded });
  } catch (err) {
    return res.status(401).json({ authenticated: false });
  }
});
app.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });
  res.status(200).json({ success: true, message: "Logged out" });
});
app.listen(PORT,()=>{
    console.log(`server is serving at ${PORT}`);
    mongoose.connect(URL);
})