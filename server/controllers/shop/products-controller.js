// import * as ProductModule from "../../models/products.js";
// const Product = ProductModule.default;


// const getFilteredProducts = async (req, res) => {
//   try {
//     const { category = "", brand = "", sortBy = "price-lowtohigh" } = req.query;

//     let filters = {};

//     if (category.length) {
//       filters.category = { $in: category.split(",") };
//     }

//     if (brand.length) {
//       filters.brand = { $in: brand.split(",") };
//     }

//     let sort = {};

//     switch (sortBy) {
//       case "price-lowtohigh":
//         sort = { price: 1 };
//         break;
//       case "price-hightolow":
//         sort = { price: -1 };
//         break;
//       case "name-a-z":
//         sort = { title: 1 };
//         break;
//       case "name-z-a":
//         sort = { title: -1 };
//         break;
//       default:
//         break;
//     }

//     const products = await Product.find(filters).sort(sort);

//     res.status(200).json({
//       success: true,
//       data: products,
//       message: "Products fetched successfully",
//     });
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }
// };


// const getProductDetails = async (req, res) => {
//   try{
//     const { id } = req.params;
//     const product = await Product.findById(id);

//     if(!product){
//       return res.status(404).json({
//         success: false,
//         message: "Product not found",
//       });
//     }
//     else{
//       res.status(200).json({
//         success: true,
//         data: product,
//         message: "Product fetched successfully",
//       });
//     }
//   }
//   catch(err){
//     console.log(err);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }

// }


// export { getFilteredProducts, getProductDetails };
import * as ProductModule from "../../models/products.js";
const Product = ProductModule.default;


const getFilteredProducts = async (req, res) => {
  try {
    const { category = "", brand = "", sortBy = "price-lowtohigh" } = req.query;

    let filters = {};

    if (category.length) {
      filters.category = { $in: category.split(",") };
    }

    if (brand.length) {
      filters.brand = { $in: brand.split(",") };
    }

    let sort = {};

    switch (sortBy) {
      case "price-lowtohigh":
        sort = { price: 1 };
        break;
      case "price-hightolow":
        sort = { price: -1 };
        break;
      case "name-a-z":
        sort = { title: 1 };
        break;
      case "name-z-a":
        sort = { title: -1 };
        break;
      default:
        break;
    }

    const products = await Product.find(filters).sort(sort);

    res.status(200).json({
      success: true,
      data: products,
      message: "Products fetched successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


const getProductDetails = async (req, res) => {
  try{
    const { id } = req.params;
    const product = await Product.findById(id);

    if(!product){
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    else{
      res.status(200).json({
        success: true,
        data: product,
        message: "Product fetched successfully",
      });
    }
  }
  catch(err){
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }

}


export { getFilteredProducts, getProductDetails };