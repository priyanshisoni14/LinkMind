import mongoose from "mongoose";
import User from "./User.js";
import Tag from "./Tag.js";
const contentTypes = ['image', 'video', 'article', 'audio'];
const contentSchema = new mongoose.Schema({
    link: { type: String, required: true },
    type: { type: String, enum: contentTypes },
    title: { type: String, required: true },
    tags: [{ type: mongoose.Types.ObjectId, ref: Tag }],
    userId: { type: mongoose.Types.ObjectId, ref: User, required: true },
});
const Content = mongoose.model('Content', contentSchema);
export default Content;
//# sourceMappingURL=Content.js.map