import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import PostCustomer from "./PostCustomer";
import CustomerTable from "./CustomerTable";




const Customer = () => {
    return(
        <div>
            <div>
                <PostCustomer/>
            </div>
            <div>
                <CustomerTable/>
            </div>
        </div>
    )
}
export default Customer;
