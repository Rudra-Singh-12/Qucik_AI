import express from "express"
import { auth } from "../Middleware/auth.js"
import { generateArticle, generateBlogTitles, generateImage, removeImageBackground, removeImageObject, resumeReview } from "../Controller/AIController.js"
import { upload } from "../config/multer.js"

const AIRoutes=express.Router()

AIRoutes.post('/generate-article',auth,generateArticle)
AIRoutes.post('/generate-blog-title',auth,generateBlogTitles)
AIRoutes.post('/generate-image',auth,generateImage)
AIRoutes.post('/remove-image-background',upload.single('image'),auth,removeImageBackground)
AIRoutes.post('/remove-image-object',upload.single('image'),auth,removeImageObject)
AIRoutes.post('/resume-review',upload.single('resume'),auth,resumeReview)



export default AIRoutes