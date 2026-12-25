const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const blacklistTokenModel = require('../models/blacklistToken.model');
const captainModel = require('../models/captain.model');

module.exports.authUser = async(req,res,next)=>{
    const token = req.cookies.token || req.header.authorization?.split(' ')[1];

    if(!token){
        return res.status(401).json({message:'No token, authorization denied'});
    }

    const isBlackListed = await blacklistTokenModel.findOne({token: token});

    if((isBlackListed)){
        return res.status(401).json({message:'Token is blacklisted, authorization denied'});
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id);

        req.user = user;

        return next();
        
    }catch(err){
        return res.status(401).json({message:'Token is not valid'});
    }


}

module.exports.authCaptain = async(req,res,next)=>{
    const token = req.cookies.token || req.header.authorization?.split(' ')[1];

    if(!token){
        return res.status(401).json({message:'No token, authorization denied'});
    }

    const isBlackListed = await blacklistTokenModel.findOne({token: token});

    if((isBlackListed)){
        return res.status(401).json({message:'Token is blacklisted, authorization denied'});
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const captain = await captainModel.findById(decoded.id);
        req.captain = captain;
        return next();
    }catch(err){
        return res.status(401).json({message:'Token is not valid'});
    }
}