const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    itemName: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    dateOfArrival: { type: String, required: true }
});

// Static method to decrement quantity
ItemSchema.statics.decrementQuantity = async function(itemId, quantityToDecrement) {
    try {
        console.log('Decrementing quantity for item:', itemId);
        console.log('Quantity to decrement:', quantityToDecrement);

        const item = await this.findById(itemId);

        if (!item) {
            console.error('Item not found');
            throw new Error('Item not found');
        }

        console.log('Current quantity:', item.quantity);

        if (item.quantity < quantityToDecrement) {
            console.error('Insufficient stock');
            throw new Error('Insufficient stock');
        }

        item.quantity -= quantityToDecrement; // Decrement the quantity
        await item.save();

        console.log('Updated quantity:', item.quantity);
        return item; // Return the updated item
    } catch (error) {
        console.error('Error in decrementQuantity:', error.message);
        throw error;
    }
};

module.exports = mongoose.model('AvailableStock', itemSchema);