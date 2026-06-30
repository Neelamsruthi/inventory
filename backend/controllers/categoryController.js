import Category from "../models/Category.js";


export const addCategory = async (req, res) => {
    try {

        const { categoryName, description } = req.body;

      
        if (!categoryName) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            });
        }

        const existingCategory = await Category.findOne({
            categoryName: categoryName.trim()
        });

        if (existingCategory) {
            return res.status(400).json({
                success: false,
                message: "Category already exists"
            });
        }

   
        const category = await Category.create({
            categoryName: categoryName.trim(),
            description
        });

        res.status(201).json({
            success: true,
            message: "Category added successfully",
            data: category
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



     export const getAllCategories = async (req, res) => {
    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";

        const query = {
            categoryName: {
                $regex: search,
                $options: "i"
            }
        };

        const totalCategories = await Category.countDocuments(query);

        const categories = await Category.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            totalCategories,
            currentPage: page,
            totalPages: Math.ceil(totalCategories / limit),
            data: categories
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


export const getCategoryById = async (req, res) => {

    try {

        const category = await Category.findById(req.params.id);

        if (!category) {

            return res.status(404).json({
                success: false,
                message: "Category not found"
            });

        }

        res.status(200).json({
            success: true,
            data: category
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


export const updateCategory = async (req, res) => {

    try {

        const { categoryName, description } = req.body;

        const category = await Category.findById(req.params.id);

        if (!category) {

            return res.status(404).json({
                success: false,
                message: "Category not found"
            });

        }

        const duplicate = await Category.findOne({
            categoryName: categoryName.trim(),
            _id: { $ne: req.params.id }
        });

        if (duplicate) {

            return res.status(400).json({
                success: false,
                message: "Category already exists"
            });

        }

        category.categoryName = categoryName;
        category.description = description;

        await category.save();

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: category
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


export const deleteCategory = async (req, res) => {

    try {

        const category = await Category.findById(req.params.id);

        if (!category) {

            return res.status(404).json({
                success: false,
                message: "Category not found"
            });

        }

        await category.deleteOne();

        res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};