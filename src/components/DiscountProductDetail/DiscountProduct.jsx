import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import DiscountProductTable from "./DiscountProductTable";
import DiscountProductDetailTable from "./DiscountProductDetailTable";
import PostDiscountCategory from "../Discount/PostDiscountCategory";




const DiscountProduct = () => {
    return(
        <div>
            <div>
                <PostDiscountCategory/>
            </div>
            <div>
                <DiscountProductTable/>
            </div>
            <div>
                <DiscountProductDetailTable/>
            </div>
        </div>
    )
}
export default DiscountProduct;
