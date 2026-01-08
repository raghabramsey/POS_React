import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import PostCustomerCategory from "./PostCustomerCategory";
import CustomerCategoryTable from "./CustomerCategoryTable";




const CustomerCategory = () => {
    return(
        <div>
            <div>
                <PostCustomerCategory/>
            </div>
            <div>
                <CustomerCategoryTable/>
            </div>
        </div>
    )
}
export default CustomerCategory;
