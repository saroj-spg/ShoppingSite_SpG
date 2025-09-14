import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice";
import adminProductsSlice from "./admin/products-slice";
import shopProductsSlice from "./shop/products-slice";
import shopCartSlice from "./shop/cart-slice";    
import shopAddressSlice from "./shop/address-slice"; 
import shopOrderSlice from './shop/order-slice';
import adminOrderSlice from './admin/order-slice';
import shopSearchSlice from './shop/search-slice';
import commonFeatureSlice from './common-slice';
import adminUserSlice from './admin/user-slice';
import adminContactSlice from './admin/contact-slice';
import shopReviewSlice from './shop/review-slice'; 
const store = configureStore({
  reducer: {
    auth: authReducer,
    adminProducts: adminProductsSlice,
    shopProducts: shopProductsSlice,
    shopCart: shopCartSlice,
    shopAddress: shopAddressSlice,
    shopOrder: shopOrderSlice,
    adminOrder: adminOrderSlice,
    shopSearch: shopSearchSlice,
    commonFeature: commonFeatureSlice,
    adminUser: adminUserSlice,
    adminContact: adminContactSlice,
    shopReview: shopReviewSlice,
  },
});

export default store;
