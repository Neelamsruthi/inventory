import Supplier from "../models/Supplier.js";

export const addSupplier = async (req, res) => {
    try {

        const {
            supplierName,
            phone,
            email,
            address,
            gstNumber
        } = req.body;

        if (!supplierName || !phone) {
            return res.status(400).json({
                success: false,
                message: "Supplier name and phone are required"
            });
        }

        const supplierExists = await Supplier.findOne({ phone });

        if (supplierExists) {
            return res.status(400).json({
                success: false,
                message: "Supplier already exists"
            });
        }

        const supplier = await Supplier.create({
            supplierName,
            phone,
            email,
            address,
            gstNumber
        });

        res.status(201).json({
            success: true,
            message: "Supplier added successfully",
            data: supplier
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getAllSuppliers = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const search = req.query.search || "";

        const query = {
            supplierName: {
                $regex: search,
                $options: "i"
            }
        };

        const totalSuppliers = await Supplier.countDocuments(query);

        const suppliers = await Supplier.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            totalSuppliers,
            currentPage: page,
            totalPages: Math.ceil(totalSuppliers / limit),
            data: suppliers
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getSupplierById = async (req, res) => {
    try {

        const supplier = await Supplier.findById(req.params.id);

        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });
        }

        res.status(200).json({
            success: true,
            data: supplier
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const updateSupplier = async (req, res) => {
    try {

        const supplier = await Supplier.findById(req.params.id);

        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });
        }

        const duplicate = await Supplier.findOne({
            phone: req.body.phone,
            _id: { $ne: req.params.id }
        });

        if (duplicate) {
            return res.status(400).json({
                success: false,
                message: "Phone number already exists"
            });
        }

        const updatedSupplier = await Supplier.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Supplier updated successfully",
            data: updatedSupplier
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const deleteSupplier = async (req, res) => {
    try {

        const supplier = await Supplier.findById(req.params.id);

        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });
        }

        await supplier.deleteOne();

        res.status(200).json({
            success: true,
            message: "Supplier deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};