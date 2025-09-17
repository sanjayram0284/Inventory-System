const mongoose = require('mongoose');

const soldItemSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
  dateSold: { type: Date, default: Date.now },
  stockItem: { type: mongoose.Schema.Types.ObjectId, ref: 'AvailableStock' }, // Reference to AvailableStock
  isReturned: { type: Boolean, default: false } // Track if the item was returned
}, { timestamps: true });

// Virtual for total price
soldItemSchema.virtual('totalPrice').get(function() {
  return this.quantity * this.price;
});

// Include virtuals in JSON responses
soldItemSchema.set('toJSON', { virtuals: true });

// Indexes
soldItemSchema.index({ itemName: 1 }); // Index on itemName
soldItemSchema.index({ dateSold: -1 }); // Index on dateSold (descending)

// Custom method to mark item as returned
soldItemSchema.methods.markAsReturned = function() {
  this.isReturned = true;
  return this.save();
};

module.exports = mongoose.model('SoldItem', soldItemSchema);