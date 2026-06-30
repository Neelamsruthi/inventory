import Category from "../models/Category.js";
import Customer from "../models/Customer.js";
import Product from "../models/Product.js";
import Purchase from "../models/Purchase.js";
import Sale from "../models/Sale.js";
import Supplier from "../models/Supplier.js";

export const getDashboard = async (req, res) => {
    try {

        const totalProducts = await Product.countDocuments();

        const totalCategories = await Category.countDocuments();

        const totalSuppliers = await Supplier.countDocuments();

        const totalCustomers = await Customer.countDocuments();

        const totalPurchases = await Purchase.countDocuments();

        const totalSales = await Sale.countDocuments();

        const lowStockProducts = await Product.countDocuments({
            $expr: {
                $lte: ["$stock", "$minimumStock"]
            }
        });

        const outOfStockProducts = await Product.countDocuments({
            stock: 0
        });

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);

        tomorrow.setDate(today.getDate() + 1);

        const todaySalesResult = await Sale.aggregate([
            {
                $match: {
                    saleDate: {
                        $gte: today,
                        $lt: tomorrow
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$totalAmount"
                    }
                }
            }
        ]);

        const firstDay = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );

        const monthlySalesResult = await Sale.aggregate([
            {
                $match: {
                    saleDate: {
                        $gte: firstDay
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$totalAmount"
                    }
                }
            }
        ]);

        const recentSales = await Sale.find()
            .populate("customer", "customerName")
            .sort({ createdAt: -1 })
            .limit(5);

        res.status(200).json({
            success: true,
            data: {
                totalProducts,
                totalCategories,
                totalSuppliers,
                totalCustomers,
                totalPurchases,
                totalSales,
                todaySales:
                    todaySalesResult.length > 0
                        ? todaySalesResult[0].total
                        : 0,
                monthlySales:
                    monthlySalesResult.length > 0
                        ? monthlySalesResult[0].total
                        : 0,
                lowStockProducts,
                outOfStockProducts,
                recentSales
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};