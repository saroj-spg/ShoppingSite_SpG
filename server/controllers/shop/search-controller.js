
import Product from '../../models/products.js';

const searchProducts = async (req, res) => {
  try {
    const { keyword } = req.query;

    if (!keyword || typeof keyword !== "string" || keyword.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid search keyword",
      });
    }

    const regEx = new RegExp(keyword.trim(), "i");

    const searchResults = await Product.find({
      $or: [
        { title: regEx },
        { description: regEx },
        { category: regEx },
        { brand: regEx },
      ],
    });

    if (searchResults.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No products matched your search",
        searchResults: [],
      });
    }

    res.status(200).json({
      success: true,
      message: "Search results fetched successfully",
      searchResults,
    });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export { searchProducts };
