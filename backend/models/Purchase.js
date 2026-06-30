import mongoose from "mongoose";

const purchaseItemSchema = new mongoose.Schema(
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

        purchasePrice: {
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

const purchaseSchema = new mongoose.Schema(
    {
        supplier: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Supplier",
            required: true
        },

        purchaseDate: {
            type: Date,
            default: Date.now
        },

        invoiceNumber: {
            type: String,
            required: true,
            unique: true
        },

        totalAmount: {
            type: Number,
            required: true
        },

        paymentStatus: {
            type: String,
            enum: ["Paid", "Pending"],
            default: "Pending"
        },

        products: [purchaseItemSchema]
    },
    {
        timestamps: true
    }
);

const Purchase = mongoose.model("Purchase", purchaseSchema);

export default Purchase;