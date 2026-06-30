import Customer from "../models/Customer.js";

export const addCustomer = async (req, res) => {
    try {

        const { customerName, phone, email, address } = req.body;

        if (!customerName || !phone) {
            return res.status(400).json({
                success: false,
                message: "Customer name and phone are required"
            });
        }

        const customerExists = await Customer.findOne({ phone });

        if (customerExists) {
            return res.status(400).json({
                success: false,
                message: "Customer already exists"
            });
        }

        const customer = await Customer.create({
            customerName,
            phone,
            email,
            address
        });

        res.status(201).json({
            success: true,
            message: "Customer added successfully",
            data: customer
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getAllCustomers = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const search = req.query.search || "";

        const query = {
            customerName: {
                $regex: search,
                $options: "i"
            }
        };

        const totalCustomers = await Customer.countDocuments(query);

        const customers = await Customer.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            totalCustomers,
            currentPage: page,
            totalPages: Math.ceil(totalCustomers / limit),
            data: customers
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getCustomerById = async (req, res) => {
    try {

        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            data: customer
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const updateCustomer = async (req, res) => {
    try {

        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        const duplicate = await Customer.findOne({
            phone: req.body.phone,
            _id: { $ne: req.params.id }
        });

        if (duplicate) {
            return res.status(400).json({
                success: false,
                message: "Phone number already exists"
            });
        }

        const updatedCustomer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Customer updated successfully",
            data: updatedCustomer
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const deleteCustomer = async (req, res) => {
    try {

        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        await customer.deleteOne();

        res.status(200).json({
            success: true,
            message: "Customer deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};