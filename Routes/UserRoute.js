//require user controllers
const UserController=require("../Controllers/AuthController");

//require express
const express=require("express");
//use express router
const router=express.Router();

const {regiserValidation,loggingValidation}=require("../validation/userValidation")

//register hhtp
router.post("/register",regiserValidation,UserController.userRegister);

//login http
router.post("/login",loggingValidation,UserController.userLogin);

//export module
module.exports=router;