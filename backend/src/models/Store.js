
import mongoose from 'mongoose';

const StoreSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Store', StoreSchema);
