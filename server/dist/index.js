import express from 'express';
import dotenv from "dotenv";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import cors from 'cors';
import connectDB from './config/db.js';
import User from './models/User.js';
import authprotect from './middleware/auth.js';
import Content from './models/Content.js';
import Link from './models/Link.js';
import { generateHash } from './utils.js';
const app = express();
const port = 3000;
//Middlewares
app.use(express.json());
app.use(cors());
dotenv.config();
await connectDB();
app.post('/api/v1/signup', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const hashed = await bcrypt.hash(password, 10);
    try {
        const user = User.create({
            username: username,
            password: hashed
        });
        await (await user).save();
        res.json({ message: 'User signed in' });
    }
    catch (error) {
        res.status(411).json({ message: 'User already exists' });
    }
});
app.post('/api/v1/signin', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const user = await User.findOne({ username });
    if (!user)
        return res.status(403).json({ message: 'User not found' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
        return res.status(403).json({ message: 'Invalid Password' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ token });
});
app.post('/api/v1/content', authprotect, async (req, res) => {
    try {
        const { link, type, title } = req.body;
        console.log("Incoming data:", { link, type, title });
        const content = await Content.create({
            link,
            type,
            title,
            //@ts-ignore
            userId: req.userId,
            tags: []
        });
        res.json({ message: 'Content added', content });
    }
    catch (err) {
        console.error("Error creating content:", err);
        res.status(500).json({ message: "Error adding content", err });
    }
});
app.get('/api/v1/content', authprotect, async (req, res) => {
    //@ts-ignore
    const userId = req.userId;
    const content = await Content.find({
        userId: userId
    }).populate("userId", 'username');
    res.json({ content });
});
app.delete('/api/v1/content', authprotect, async (req, res) => {
    const contentId = req.body.contentId;
    const result = await Content.deleteOne({
        _id: contentId,
        //@ts-ignore
        userId: req.userId
    });
    if (result.deletedCount === 0) {
        return res.status(404).json({ message: "Content not found or not authorized" });
    }
    res.json({ message: 'Content Deleted' });
});
app.post('/api/v1/brain/share', authprotect, async (req, res) => {
    const share = req.body.share;
    //@ts-ignore
    const userId = req.userId;
    const hash = generateHash(10);
    if (share) {
        const existingLink = await Link.findOne({ userId: userId });
        if (existingLink)
            return res.json({ hash: existingLink.hash });
        const link = await Link.create({ userId, hash });
        res.json({ message: 'Updated sharable link', hash });
    }
    else {
        await Link.deleteOne({ userId: userId });
        res.json({ message: 'Removed sharable link' });
    }
});
app.get('/api/v1/brain/:shareLink', async (req, res) => {
    const hash = req.params.shareLink;
    const link = await Link.findOne({ hash });
    if (!link)
        return res.status(404).json({ message: 'Link not found' });
    const content = await Content.findOne({
        userId: link.userId._id,
    });
    const user = await User.findOne({ _id: link.userId });
    if (!user)
        return res.status(404).json({ message: 'User not found' });
    res.json({
        username: user.username,
        content: content
    });
});
app.listen(port, () => {
    console.log(`server is listening on ${port}`);
});
//# sourceMappingURL=index.js.map