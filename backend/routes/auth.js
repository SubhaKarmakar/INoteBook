const express=require('express');
const User=require('../models/User');
const router=express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fetchuser=require('../middleware/fetchuser');

const JWT_SECRET="Subhaisagoodb$0y";

//Route:1-Create an user using :POST "/api/auth". Doesn't require auth altough//No Login required
router.post('/createuser', [
    body('name', 'Enter a valid name').isLength({ min: 3 }),
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password should contain 5 words atleast').isLength({ min: 5 })
],async (req, res)=>{
    let success=false;
    /*const obj={
        a: 'thios',
        number: 34
    };
    res.json(obj);*/
    //console.log(req.body);
    //const user=User(req.body);
    //user.save();
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({success, errors:errors.array()});
    }
    
    try {
        //Check whether the user with this email already exists or not
        let user=await User.findOne({email:req.body.email});
        if(user){
            return res.status(400).json({success, error:"Sorry an user with this email already exist"});
        }
        const salt=await bcrypt.genSalt(10);
        const secPass=await bcrypt.hash(req.body.password, salt);
        //Create a new user
        user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: secPass
        });
        const data={
            user:{
                id:user.id
            }
        }
        const authToken=jwt.sign(data, JWT_SECRET);
        //console.log("JWT Generated: ",authToken);
        //console.warn("JWT Generated:", authToken);


        //res.json(user);
        success=true;
        res.json({success, authToken});
        {/*res.json({ 
            user,
            authToken: authToken 
        });*/}


    } catch (error) {
        console.error(error);
        res.status(500).json({success: false, error:"Internal Server Error"});
    }
    /*User.create({
        name:req.body.name,
        email:req.body.email,
        password:req.body.password
    }).then(user=>res.json(user));*/ //As this method has no catch block to handle error so NOde.js won't continue with it
    //res.send(req.body);
});


//Route:2-Authenticate an User using:POST"/api/auth/login". No login required
router.post('/login', [
    body('email', 'Enter a valid email').isEmail(),
    //body('password', 'Password should contain 5 words atleast').isLength({ min: 5 })
    body('password','Password can\'t be blanked').exists()
],async (req, res)=>{
    let success=false;
    //If there are errors, return Bad request and the errors
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    const{email, password}=req.body;
    try{
        //Find user by email
        let user=await User.findOne({email});
        if(!user){
            success=false;
            return res.status(400).json({error:'Please login with correct credentials'});
        }
        //Compairing Password
        const passwordCompare=await bcrypt.compare(password, user.password);
        if(!passwordCompare){
            success=false;
            return res.status(400).json({success, error:'Please loging with correct credentials'});
        }
        const data={
            user:{
                id:user.id
            }
        }
        const authToken=jwt.sign(data, JWT_SECRET);
        success=true;
        res.json({success, authToken});
    }catch(error){
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

//Route 3:- Get loggined user details using: POST "/api/auth/getuser". Loggin required
router.post('/getuser', fetchuser, async (req, res)=>{
    try{
        userId=req.user.id;
        const user=await User.findById(userId).select("-password");
        res.send(user);
    }catch(error){
        console.log(error.message);
        res.status(500).send("Internal Server Error");
    }
});
module.exports=router;