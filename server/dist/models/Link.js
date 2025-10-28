import mongoose from 'mongoose';
import User from './User.js';
const linkSchema = new mongoose.Schema({
    hash: { type: String },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: User, required: true, unique: true },
});
const Link = mongoose.model('Link', linkSchema);
export default Link;
//# sourceMappingURL=Link.js.map