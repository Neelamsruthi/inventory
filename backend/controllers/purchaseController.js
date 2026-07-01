import Purchase from "../models/Purchase.js";
import Product from "../models/Product.js";
import Supplier from "../models/Supplier.js";

export const addPurchase = async (req, res) => {
    try {

        const {
            supplier,
             purchaseDate,
            invoiceNumber,
            paymentStatus,
            products
        } = req.body;

        if (!supplier || !invoiceNumber || !products || products.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        const supplierExists = await Supplier.findById(supplier);

        if (!supplierExists) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });
        }

        const invoiceExists = await Purchase.findOne({ invoiceNumber });

        if (invoiceExists) {
            return res.status(400).json({
                success: false,
                message: "Invoice number already exists"
            });
        }

        let totalAmount = 0;

        const purchaseItems = [];

        for (const item of products) {

            const product = await Product.findById(item.product);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            const subtotal = item.quantity * item.purchasePrice;

            totalAmount += subtotal;

            purchaseItems.push({
                product: item.product,
                quantity: item.quantity,
                purchasePrice: item.purchasePrice,
                subtotal
            });

            product.stock += Number(item.quantity);

            product.purchasePrice = item.purchasePrice;

            await product.save();

        }

        const purchase = await Purchase.create({
            supplier,
             purchaseDate,
            invoiceNumber,
            paymentStatus,
            totalAmount,
            products: purchaseItems
        });

        const result = await Purchase.findById(purchase._id)
            .populate("supplier", "supplierName")
            .populate("products.product", "productName productCode");

        res.status(201).json({
            success: true,
            message: "Purchase added successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getAllPurchases = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 10;

        const totalPurchases = await Purchase.countDocuments();

        const purchases = await Purchase.find()
            .populate("supplier", "supplierName")
            .populate("products.product", "productName productCode")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            totalPurchases,
            currentPage: page,
            totalPages: Math.ceil(totalPurchases / limit),
            data: purchases
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const getPurchaseById = async (req, res) => {

    try {

        const purchase = await Purchase.findById(req.params.id)
            .populate("supplier")
            .populate("products.product");

        if (!purchase) {
            return res.status(404).json({
                success: false,
                message: "Purchase not found"
            });
        }

        res.status(200).json({
            success: true,
            data: purchase
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const deletePurchase = async (req, res) => {

    try {

        const purchase = await Purchase.findById(req.params.id);

        if (!purchase) {
            return res.status(404).json({
                success: false,
                message: "Purchase not found"
            });
        }

        for (const item of purchase.products) {

            const product = await Product.findById(item.product);

            if (product) {
                product.stock -= item.quantity;

                if (product.stock < 0) {
                    product.stock = 0;
                }

                await product.save();
            }

        }

        await purchase.deleteOne();

        res.status(200).json({
            success: true,
            message: "Purchase deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};