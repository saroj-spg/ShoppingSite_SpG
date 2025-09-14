import Product from "../../models/products.js";
import  {imageUploadUtil} from "../../helpers/cloudinary.js";



const addProduct = async (req, res) => {
    try {
     
        console.log("req.file:", req.file);
        console.log("req.body.image:", req.body.image);

        let imageUrl = "";
        if (req.file) {
            const result = await imageUploadUtil(req.file);
            imageUrl = result.secure_url;
        } else if (req.body.image) {
            imageUrl = req.body.image;
        }
        console.log("Final imageUrl:", imageUrl);

        const {
            title,
            description,
            category,
            brand,
            price,
            salePrice,
            totalStock,
        } = req.body;

        const product = new Product({
            image: imageUrl,
            title,
            description,
            category,
            brand,
            price,
            salePrice,
            totalStock,
        });
        await product.save();

        res.status(201).json({
            success: true,
            data: product,
            message: "Product added successfully",
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};


const handleImageUpload = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No image file provided",
            });
        }
        const result = await imageUploadUtil(req.file);
        res.status(200).json({
            success: true,
            imageUrl: result.secure_url || result.url,
            message: "Image uploaded successfully",
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const fetchAllProducts = async (req, res) => {
    try {
        const listOfProducts = await Product.find({});
        res.status(200).json({
            success: true,
            data: listOfProducts,
            message: "Products fetched successfully",
        });
    } catch (err) {
        console.error("Error:", err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const editProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            title,
            description,
            category,
            brand,
            price,
            salePrice,
            totalStock,
        } = req.body;

        const findProduct = await Product.findById(id);

        if (!findProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // If a new image file is uploaded, update it
        if (req.file) {
            const result = await imageUploadUtil(req.file);
            findProduct.image = result.secure_url;
        } else if (req.body.image) {
            findProduct.image = req.body.image;
        }

        findProduct.title = title;
        findProduct.description = description;
        findProduct.category = category;
        findProduct.brand = brand;
        findProduct.price = price;
        findProduct.salePrice = salePrice;
        findProduct.totalStock = totalStock;

        await findProduct.save();

        res.status(200).json({
            success: true,
            data: findProduct,
            message: "Product edited successfully",
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await Product.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

export { addProduct, handleImageUpload, fetchAllProducts, editProduct, deleteProduct };