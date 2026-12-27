import type {Request,Response,NextFunction} from "express";
import {z} from "zod";
import {ContactMessage} from "../models/contact.model";
import { sendInquiryNotification } from "../config/mailer";
const schema=z.object({name:z.string().trim().min(2).max(100),email:z.string().trim().email().max(254),phone:z.string().trim().max(30).optional().default(""),subject:z.string().trim().min(3).max(150),message:z.string().trim().min(10).max(5000)});
export async function createContact(req:Request,res:Response,next:NextFunction){try{const parsed=schema.safeParse(req.body);if(!parsed.success){res.status(400).json({success:false,message:"Please check the information entered.",errors:parsed.error.flatten().fieldErrors});return;}
const saved=await ContactMessage.create(parsed.data);
try {
  await sendInquiryNotification(
    `New Contact Message - ${saved.name}`,
    `Name: ${saved.name}
Email: ${saved.email}
Phone: ${saved.phone || "Not provided"}
Subject: ${saved.subject}

Message:
${saved.message}

Submitted: ${saved.createdAt}`
  );
} catch (emailError) {
  console.error("Contact notification email failed:", emailError);
}

res.status(201).json({success:true,message:"Your message has been received. We'll get back to you soon.",data:{id:saved._id,createdAt:saved.createdAt}});}catch(err){next(err);}}
