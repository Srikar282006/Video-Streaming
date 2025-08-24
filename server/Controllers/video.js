const User=require("../Models/user")
const Video=require('../Models/video')


exports.uploadVideo=async(req,res)=>{
    try{
        const {title,description,videoLink,thumbnail,videoType}=req.body
         const videoUpload=new Video({user:req.user._id,title,description,videoLink,thumbnail,videoType})
         await videoUpload.save()
         
         res.status(201).json({success:"true",videoUpload})
    }catch(error){
    res.status(404).json({error})
    }
}


exports.getAllVideo=async(req,res)=>{
    try{
        const videos=await Video.find().populate("user",'channelName userName profilePic createdAt');
        res.status(201).json({success:true,"videos":videos});
    }catch(error){
        res.status(500).json({error:"Server error"})
    }
}

exports.getVideoById=async(req,res)=>{
    try{
        const {id}=req.params
  const video=await Video.findById({_id:id}).populate("user",'channelName userName profilePic createdAt')
  res.status(201).json({success:true,"videos":video});
  
    }catch(error){
         res.status(500).json({error:"Server error"})
    }
}


exports.getAllVideoByUserID=async(req,res)=>{
    try{
        const {userId}=req.params
        const videobyuser=await Video.find({user:userId}).populate("user",'channelName userName profilePic createdAt about')
        res.status(201).json({success:true,"videos":videobyuser});
    }catch(error){
    res.status(500).json({error:"Server error"})
    }
}
