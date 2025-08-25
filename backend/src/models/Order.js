
import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    store: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 }
  }],
  status: { type: String, enum: ['pending','paid','shipped','delivered','cancelled'], default: 'pending' },
  total: { type: Number, required: true, min: 0 }
}, { timestamps: true });

export default mongoose.model('Order', OrderSchema);
