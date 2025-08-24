var express= require("express");
var app=express()
var port=4000
const cookieParser=require('cookie-parser')
const cors=require('cors')
app.use(express.json())
app.use(cookieParser())
require('./Connection/conn.js');

const AuthRoutes=require('./Routes/user')
const VideoRoutes=require('./Routes/video.js')
const CommentRoutes=require('./Routes/comment.js')
app.use(cors({
    origin:'http://localhost:3000',
    credentials:true
}))
app.use('/auth',AuthRoutes)
app.use('/api',VideoRoutes)
app.use('/commentApi',CommentRoutes)

app.listen(port,()=>{ console.log("Our backend project is running on Port 4000")});
