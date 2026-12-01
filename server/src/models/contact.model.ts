import {model,Schema} from "mongoose";
const schema=new Schema({name:{type:String,required:true,trim:true,maxlength:100},email:{type:String,required:true,trim:true,lowercase:true,maxlength:254},phone:{type:String,trim:true,maxlength:30,default:""},subject:{type:String,required:true,trim:true,maxlength:150},message:{type:String,required:true,trim:true,maxlength:5000},status:{type:String,enum:["new","read","replied","closed"],default:"new"}},{timestamps:true});
export const ContactMessage=model("ContactMessage",schema);
