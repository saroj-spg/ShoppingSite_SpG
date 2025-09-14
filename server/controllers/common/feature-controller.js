// import Feature from "../../models/Feature.js";

// const addFeatureImage = async (req, res) => {
//   try {
//     const { image } = req.body || {};

//     if (!image) {
//       return res.status(400).json({
//         success: false,
//         message: "Image field is required",
//       });
//     }

//     const featureImage = new Feature({ image });
//     await featureImage.save();

//     res.status(200).json({
//       success: true,
//       message: "Feature image added successfully",
//       featureImage,
//     });
//   } catch (err) {
//     console.error("Error in addFeatureImage:", err);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }
// };


// const getFeatureImages = async (req, res) => {
//   try {
//     const featureImages = await Feature.find({});
//     res.status(200).json({
//       success: true,
//       featureImages,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }
// };

// export { addFeatureImage, getFeatureImages };
import Feature from "../../models/Feature.js";

const addFeatureImage = async (req, res) => {
  try {
    const { image } = req.body || {};

    if (!image) {
      return res.status(400).json({
        success: false,
        message: "Image field is required",
      });
    }

    const featureImage = new Feature({ image });
    await featureImage.save();

    res.status(200).json({
      success: true,
      message: "Feature image added successfully",
      data: featureImage,
    });
  } catch (err) {
    console.error("Error in addFeatureImage:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getFeatureImages = async (req, res) => {
  try {
    const featureImages = await Feature.find({});
    res.status(200).json({
      success: true,
      data: featureImages,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const deleteFeatureImage = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedImage = await Feature.findByIdAndDelete(id);

    if (!deletedImage) {
      return res.status(404).json({
        success: false,
        message: "Feature image not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Feature image deleted successfully",
      data: deletedImage,
    });
  } catch (err) {
    console.error("Error in deleteFeatureImage:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export { addFeatureImage, getFeatureImages, deleteFeatureImage };
