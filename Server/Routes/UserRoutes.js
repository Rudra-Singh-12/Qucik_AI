import express from 'express'
import { auth } from '../Middleware/auth.js'
import { getPublishedCreations, getUserCreation, toggleLikeCreations } from '../Controller/UserController.js'


const userRouter=express.Router()

userRouter.get('/get-user-creations',auth,getUserCreation)
userRouter.get('/get-publish-creations',auth,getPublishedCreations)
userRouter.post('/toggle-like-creations',auth,toggleLikeCreations)

export default userRouter;