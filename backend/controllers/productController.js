import Product from "../models/Product.js";
import Category from "../models/Category.js";

export const addProduct = async (req, res) => {
    try {

        const {
            productName,
            productCode,
            barcode,
            category,
            brand,
            purchasePrice,
            sellingPrice,
            stock,
            minimumStock,
            unit,
            description
        } = req.body;

        if (
            !productName ||
            !productCode ||
            !category ||
            !purchasePrice ||
            !sellingPrice
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        const categoryExists = await Category.findById(category);

        if (!categoryExists) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        const productExists = await Product.findOne({ productCode });

        if (productExists) {
            return res.status(400).json({
                success: false,
                message: "Product code already exists"
            });
        }

        const image = req.file ? req.file.filename : "";

        const product = await Product.create({
            productName,
            productCode,
            barcode,
            category,
            brand,
            purchasePrice,
            sellingPrice,
            stock,
            minimumStock,
            unit,
            description,
            image
        });

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            data: product
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getAllProducts = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const search = req.query.search || "";

        const query = {
            productName: {
                $regex: search,
                $options: "i"
            }
        };

        const totalProducts = await Product.countDocuments(query);

        const products = await Product.find(query)
            .populate("category", "categoryName")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            totalProducts,
            currentPage: page,
            totalPages: Math.ceil(totalProducts / limit),
            data: products
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getProductById = async (req, res) => {
    try {

        const product = await Product.findById(req.params.id)
            .populate("category", "categoryName");

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const updateProduct = async (req, res) => {
    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        const duplicate = await Product.findOne({
            productCode: req.body.productCode,
            _id: { $ne: req.params.id }
        });

        if (duplicate) {
            return res.status(400).json({
                success: false,
                message: "Product code already exists"
            });
        }

        if (req.file) {
            req.body.image = req.file.filename;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: updatedProduct
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const deleteProduct = async (req, res) => {
    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        await product.deleteOne();

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};