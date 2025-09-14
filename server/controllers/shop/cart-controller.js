import Cart from '../../models/Cart.js';
import Product from '../../models/products.js';

export const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    if (!userId || !productId || !quantity) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [{ productId, quantity }],
      });
    } else {
      const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
      if (itemIndex > -1) {
        return res.status(400).json({ success: false, message: "Product already added to cart" });
      }
      cart.items.push({ productId, quantity });
    }

    await cart.save();
    return res.status(200).json({ success: true, message: "Added to cart successfully", data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const fetchCartItems = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({ success: false, message: "UserId required" });
    }

    const cart = await Cart.findOne({ userId }).populate('items.productId');

    if (!cart) {
      return res.status(200).json({ success: true, data: { items: [] } });
    }

    return res.status(200).json({ success: true, data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCartItemQty = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    if (!userId || !productId || quantity === undefined) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: "Product not in cart" });
    }

    cart.items[itemIndex].quantity = quantity;

    await cart.save();
    return res.status(200).json({ success: true, message: "Cart updated", data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    if (!userId || !productId) {
      return res.status(400).json({ success: false, message: "Missing required parameters" });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    cart.items = cart.items.filter(item => item.productId.toString() !== productId);

    await cart.save();

    return res.status(200).json({ success: true, message: "Item deleted", data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};



export const clearCartByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({ success: false, message: "UserId required" });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(200).json({ success: true, message: "Cart already empty" });
    }

    cart.items = [];
    await cart.save();

    return res.status(200).json({ success: true, message: "Cart cleared", data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};