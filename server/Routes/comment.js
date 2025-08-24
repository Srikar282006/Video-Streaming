const express=require('express')
const router=express.Router()
const commentcontroller = require('../Controllers/comment.js')
const auth=require('../middleware/authentication')

router.post('/comment',auth,commentcontroller.addComment);
router.get('/comment/:videoId',commentcontroller.getCommentByVideoId)

module.exports=router