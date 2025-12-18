import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from './Models/User.js';

dotenv.config();

const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log("MongoDB connection Failure"));


app.post('/register',async (req,res) => {
    const {username,password} = req.body;
    const hashedpass = await bcrypt.hash(password,10);

    const user = new User({
        username,
        password : hashedpass
    });
    await user.save();
    res.json({message : "Registration SuccessFull"});

})

app.post('/login' ,async (req,res) => {
    const {username,password} = req.body;
    const user = await User.findOne({username});
    if(!user) return res.status(400).json({message : "User Not Found"})
    
    const match = await bcrypt.compare(password,user.password);
    if(!match) return res.status(400).json({message : "Password Incorrect"});

    const token = jwt.sign(
        {
            id : user._id
        },
        process.env.JWT_SECRET,
        {expiresIn : '1h'}
    );
    res.json({success : true,token});
});

app.get("/dashboard", async (req,res) => {
    const token = req.headers.authorization;
    if(!token) return res.status(401).json({message : "No Token"});

    try{
        jwt.verify(token,process.env.JWT_SECRET);
        res.json({message : "DashBoard accessed"});
    }
    catch{
        res.status(401).json({message : "Invalid Token"});
    }
});

app.listen(5000,() => {
    console.log("Server running on the port 5000");
})