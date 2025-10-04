import openAI from "openai"
import sql from "../config/db.js";
import { clerkClient } from "@clerk/express";
import axios from "axios";
import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
import pdf from 'pdf-parse/lib/pdf-parse.js';



const AI = new openAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});


export const generateArticle = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt, length } = req.body
        const plan = req.plan
        const free_usage = req.free_usage

        if (plan !== "premium_plan" && free_usage >= 10) {
            return res.json({ success: false, message: "Limit reqached. Upgrade to continue." })
        }


        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: length,
        });

        const content = response.choices[0].message.content

        await sql` INSERT INTO creations (user_id,prompt,content,type) VALUES (${userId},${prompt},${content},'article')`

        if (plan !== "premium_plan") {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({ success: true, content })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const generateBlogTitles = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // ✅ Limit free users to 10 uses
        if (plan !== "premium_plan" && free_usage >= 10) {
            return res.status(403).json({
                success: false,
                message: "Limit reached. Upgrade to continue."
            });
        }

        // ✅ Generate blog titles using AI (double-check your model name if using Gemini via a wrapper)
        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash", // Make sure your AI instance supports this model
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: 100,
        });

        const content = response.choices[0].message.content;

        // ✅ Save the result to the database
        await sql`
            INSERT INTO creations (user_id, prompt, content, type)
            VALUES (${userId}, ${prompt}, ${content}, 'Blog-title')
        `;

        // ✅ Update free usage count for free users
        if (plan !== "premium_plan") {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            });
        }

        res.json({ success: true, content });

    } catch (error) {
        console.error("Error generating blog titles:", error);
        res.status(500).json({
            success: false,
            message: error.message || "An unexpected error occurred"
        });
    }
};

export const generateImage = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt, publish } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // 🚫 Only allow premium users
        if (plan !== "premium_plan") {
            return res.status(403).json({
                success: false,
                message: "This feature is only available for premium subscriptions",
            });
        }

        // ✅ Prepare form data
        const formData = new FormData();
        formData.append('prompt', prompt);

        // ✅ Make API request to ClipDrop
        const response = await axios.post(
            'https://clipdrop-api.co/text-to-image/v1',
            formData,
            {
                headers: {
                    'x-api-key': process.env.CLIPDROP_API_KEY,
                },
                responseType: "arraybuffer",
            }
        );

        // ✅ Convert image buffer to base64 Data URI
        const base64Image = `data:image/png;base64,${Buffer.from(response.data).toString('base64')}`;

        // ✅ Upload to Cloudinary
        const { secure_url } = await cloudinary.uploader.upload(base64Image);

        // ✅ Save metadata to DB
        await sql`
            INSERT INTO creations (user_id, prompt, content, type, publish)
            VALUES (${userId}, ${prompt}, ${secure_url}, 'image', ${publish ?? false})
        `;

        res.json({ success: true, content: secure_url });

    } catch (error) {
        console.error('Image generation error:', error); // for debugging
        res.status(500).json({
            success: false,
            message: error.message || 'An unexpected error occurred',
        });
    }
};

export const removeImageBackground = async (req, res) => {
    try {
        const { userId } = await req.auth(); // ✅ Fix Clerk deprecation
        const image = req.file;              // ✅ Correct file access
        const plan = req.plan;

        // ✅ Check if image was uploaded
        if (!image || !image.path) {
            return res.status(400).json({
                success: false,
                message: "No image file uploaded.",
            });
        }

        // 🚫 Only allow premium users
        if (plan !== "premium_plan") {
            return res.status(403).json({
                success: false,
                message: "This feature is only available for premium subscriptions",
            });
        }

        // ✅ Upload to Cloudinary with background removal
        const { secure_url } = await cloudinary.uploader.upload(image.path, {
            transformation: [
                {
                    effect: "background_removal",
                    background_removal: "remove_the_background",
                },
            ],
        });

        // ✅ Save record in DB
        await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, 'Remove background from image', ${secure_url}, 'image')
    `;

        res.json({ success: true, content: secure_url });

    } catch (error) {
        console.error("Remove Background error:", error);
        res.status(500).json({
            success: false,
            message: error.message || "An unexpected error occurred",
        });
    }
};

export const removeImageObject = async (req, res) => {
    try {
        const { userId } = await req.auth(); // ✅ fix Clerk deprecation
        const image = req.file;              // ✅ correct access to uploaded file
        const plan = req.plan;
        const { object } = req.body;

        // ✅ Validate input
        if (!object) {
            return res.status(400).json({ success: false, message: "Object to remove is required." });
        }

        if (!image || !image.path) {
            return res.status(400).json({ success: false, message: "No image uploaded." });
        }

        // 🚫 Only allow premium users
        if (plan !== "premium_plan") {
            return res.status(403).json({
                success: false,
                message: "This feature is only available for premium subscriptions",
            });
        }

        // ✅ Upload image to Cloudinary
        const uploaded = await cloudinary.uploader.upload(image.path, {
            resource_type: "image"
        });

        const public_id = uploaded.public_id;

        // ✅ Apply transformation to remove object
        const image_url = cloudinary.url(public_id, {
            transformation: [{ effect: `gen_remove:${object}` }],
            resource_type: 'image'
        });

        // ✅ Save record in database
        await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${`Removed ${object} from image`}, ${image_url}, 'image')
    `;

        res.json({ success: true, content: image_url });

    } catch (error) {
        console.error("Remove Background error:", error);
        res.status(500).json({
            success: false,
            message: error.message || "An unexpected error occurred",
        });
    }
};


export const resumeReview = async (req, res) => {
    try {
        const { userId } = req.auth();
        const resume = req.file;
        const plan = req.plan;

        if (plan !== "premium_plan") {
            return res.status(403).json({
                success: false,
                message: "This feature is only available for premium subscriptions",
            });
        }

        if (!resume) {
            return res.status(400).json({
                success: false,
                message: "No resume file uploaded",
            });
        }

        if (resume.size > 5 * 1024 * 1024) {
            return res.status(400).json({
                success: false,
                message: "Resume file size exceeds allowed size (5MB)",
            });
        }

        // Read file buffer
        const dataBuffer = fs.readFileSync(resume.path);

        // Parse PDF text
        const pdfData = await pdf(dataBuffer);

        // Build prompt for AI
        const prompt = `Review the following resume and provide constructive feedback on its strengths, weaknesses, and areas for improvement. Resume Content:\n\n${pdfData.text}`;

        // Call AI API
        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content;

        // Save to DB
        await sql`
            INSERT INTO creations (user_id, prompt, content, type)
            VALUES (${userId}, 'Review the uploaded resume', ${content}, 'resume-review')
        `;

        res.json({ success: true, content });

    } catch (error) {
        console.error('Resume-Review error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'An unexpected error occurred',
        });
    }
};