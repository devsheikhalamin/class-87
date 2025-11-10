
import mongoose from 'mongoose';
const { Schema } = mongoose;

const blogSchema = new Schema({
    email: String,
    password: String,
    role: String,

});

export const ProUser = mongoose.model('ProUser', blogSchema);
