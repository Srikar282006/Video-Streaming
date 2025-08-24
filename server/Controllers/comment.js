const User=require('../Models/user.js')
const Video=require('../Models/video.js')
const Comment=require('../Models/comment.js')
const video = require('../Models/video.js')

exports.addComment=async(req,res)=>{
    try{
        const {video,message}=req.body
        const comment=new Comment({user:req.user._id,video,message})
        await comment.save()
        res.status(201).json({message:"Success",comment})
    }catch(error){
        res.status(500).json({error})
    }
}

exports.getCommentByVideoId=async(req,res)=>{
    try{
    const {videoId}=req.params
    const getComment=await Comment.find({video:videoId}).populate("user",'channelName userName profilePic createdAt')
    res.status(201).json({message:"Success",getComment})
    }catch(error){
         res.status(500).json({error})
    }
}

