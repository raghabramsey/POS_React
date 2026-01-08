import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import PostUser from "./PostUser";
import UserTable from "./UserTable";




const Customer = () => {
    return(
        <div>
            <div>
                <PostUser/>
            </div>
            <div>
                <UserTable/>
            </div>
        </div>
    )
}
export default Customer;
