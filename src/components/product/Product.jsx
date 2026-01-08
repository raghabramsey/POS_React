import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import PostProductDetails from "../productDetails/PostProductDetails";
import ProductTable from "../productDetails/ProductTable";
import PostProduct from "./PostProduct";
import PostCategory from "../category/PostCategory";
import styles from "./mystyle.module.css";
const Product = () => {
  var container = {
    display: "flex"
  };
  var child = {
    flex: 1,
  
  };
  return (
      <div>

      
    <div style={container}>
      <div style={child}>
        <div>
          <PostCategory />
        </div>
        <div>
          <PostProduct />
        </div>
      </div>
      <div style={child}>
        <PostProductDetails />
      </div>
      
    </div>
    <div>
        <ProductTable/>
    </div>
    </div>
  );
};
export default Product;
