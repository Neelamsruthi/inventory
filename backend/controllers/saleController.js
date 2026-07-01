import Sale from "../models/Sale.js";
import Product from "../models/Product.js";
import Customer from "../models/Customer.js";

export const addSale = async (req, res) => {

    try {

        const {
            customer,
            saleDate,
            invoiceNumber,
            paymentMethod,
            discount,
            products
        } = req.body;

        if (!invoiceNumber || !products || products.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        if (customer) {

            const customerExists = await Customer.findById(customer);

            if (!customerExists) {
                return res.status(404).json({
                    success: false,
                    message: "Customer not found"
                });
            }

        }

        const invoiceExists = await Sale.findOne({ invoiceNumber });

        if (invoiceExists) {
            return res.status(400).json({
                success: false,
                message: "Invoice number already exists"
            });
        }

        let totalAmount = 0;

        const saleItems = [];

        for (const item of products) {

            const product = await Product.findById(item.product);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `${product.productName} has only ${product.stock} items in stock`
                });
            }

            const subtotal = item.quantity * item.sellingPrice;

            totalAmount += subtotal;

            saleItems.push({
                product: item.product,
                quantity: item.quantity,
                sellingPrice: item.sellingPrice,
                subtotal
            });

            product.stock -= item.quantity;

            await product.save();

        }

        const finalAmount = totalAmount - Number(discount || 0);

        const sale = await Sale.create({
            customer,
            invoiceNumber,
            paymentMethod,
            saleDate,
            discount,
            totalAmount: finalAmount,
            products: saleItems
        });

        const result = await Sale.findById(sale._id)
            .populate("customer", "customerName")
            .populate("products.product", "productName productCode");

        res.status(201).json({
            success: true,
            message: "Sale completed successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
export const getAllSales = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const totalSales = await Sale.countDocuments();

        const sales = await Sale.find()
            .populate("customer", "customerName")
            .populate("products.product", "productName")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            totalSales,
            currentPage: page,
            totalPages: Math.ceil(totalSales / limit),
            data: sales
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const getSaleById = async (req, res) => {

    try {

        const sale = await Sale.findById(req.params.id)
            .populate("customer")
            .populate("products.product");

        if (!sale) {
            return res.status(404).json({
                success: false,
                message: "Sale not found"
            });
        }

        res.status(200).json({
            success: true,
            data: sale
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const deleteSale = async (req, res) => {

    try {

        const sale = await Sale.findById(req.params.id);

        if (!sale) {
            return res.status(404).json({
                success: false,
                message: "Sale not found"
            });
        }

        for (const item of sale.products) {

            const product = await Product.findById(item.product);

            if (product) {

                product.stock += item.quantity;

                await product.save();

            }

        }

        await sale.deleteOne();

        res.status(200).json({
            success: true,
            message: "Sale deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};