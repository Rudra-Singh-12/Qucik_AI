// auth.js
import { clerkClient } from "@clerk/express";

export const auth = async (req, res, next) => {
    try {
        if (!req.auth || !req.auth.userId) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }

        const { userId, has } = req.auth();

        const hasPremiumPlan = await has({ plan: "premium_plan" });

        const user = await clerkClient.users.getUser(userId);

        if(!hasPremiumPlan && user.privateMetadata.free_usage){
            req.free_usage=user.privateMetadata.free_usage
        }else{
            await clerkClient.users.updateUserMetadata(userId,{
                privateMetadata:{
                    free_usage:0
                }
            })
            req.free_usage=0;
        }


        req.plan = hasPremiumPlan ? "premium_plan" : "Free";

        next();
    } catch (error) {
        console.error("Auth middleware error:", error);
        // It's better to respond with a 403 or 401 if it's an auth-related failure
        res.status(500).json({ success: false, message: error.message });
    }
};