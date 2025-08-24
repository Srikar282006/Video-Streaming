const express=require('express')
const router=express.Router()
const userController=require('../Controllers/user')

router.post("/signUp",userController.signup);
router.post("/login",userController.signIn);
router.post("/logout",userController.logout);

module.exports =router;