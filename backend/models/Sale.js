import mongoose from "mongoose";

const saleItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },

        quantity: {
            type: Number,
            required: true
        },

        sellingPrice: {
            type: Number,
            required: true
        },

        subtotal: {
            type: Number,
            required: true
        }
    },
    {
        _id: false
    }
);

const saleSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Customer"
        },

        invoiceNumber: {
            type: String,
            required: true,
            unique: true
        },

        saleDate: {
            type: Date,
            default: Date.now
        },

        paymentMethod: {
            type: String,
            enum: ["Cash", "UPI", "Card"],
            default: "Cash"
        },

        discount: {
            type: Number,
            default: 0
        },

        totalAmount: {
            type: Number,
            required: true
        },

        products: [saleItemSchema]
    },
    {
        timestamps: true
    }
);

const Sale = mongoose.model("Sale", saleSchema);

export default Sale;