import express from 'express';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

dotenv.config();

const app = express();
app.use(express.json());


const users=[];


//Register Route
app.post('/regiser',async (req,res)=>{

    const {username,email,password} = req.body;

    //Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if(existingUser){
        return res.status(400).json({message:'User already exists'});
    }

    //Hash password
    const hashedPassword = await bcrypt.hash(password,10);

    //Create new user
    const newUser = users.push({username,email,password:hashedPassword});

    return res.status(201).json({message:'User registered successfully',user:newUser});
}
)


//login Route
app.post('/login',async(req,res)=>{
    const {email,password} = req.body;

    //Check if user exists
    const user = users.find(user => user.email === email);
    if(!user){
        return res.status(400).json({message:'Invalid email or password'});
    }

    //Compare password
    const isPasswordValid = await bcrypt.compare(password,user.password);
    if(!isPasswordValid){
        return res.status(400).json({message:'Invalid credentials'});
    }

    //Generate JWT
    const token = jwt.sign({email:user.email},process.env.JWT_SECRET_KEY,{expiresIn:'1h'});

    return res.status(200).json({message:'login successful',token});
})

//Middleware to verify JWT
const verifyToken = (req,res,next)=>{
    const authHeader = req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({message:'No token provided'});
    }

    const token = authHeader.split(' ')[1];

    jwt.verify(token,process.env.JWT_SECRET_KEY,(err,decoded)=>{
        if(err){
            return res.status(401).json({message:'Invalid token'});
        }

        req.user = decoded;
        next();
    });
};


app.get('/profile',verifyToken,(req,res)=>{
    res.json({message:'Access granted to profile route',user:req.user});
})

app.listen(3000,()=>{
    console.log('Server is running on http://localhost:3000');
})