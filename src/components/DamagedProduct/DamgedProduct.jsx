import { rgbToHex } from "@material-ui/core";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";



import DamagedProductTable from "./DamagedproductTable";
import UpdatePurchaseReturn from "./UpdatePurchaseReturn";
import PurchaseReturn from "./PurchaseReturn";


const DamagedProduct = () => {
  var body = {
    height:"100%",
    width: "100%",
    
  };
  return (
    <div style={body}>
      <div>
        <UpdatePurchaseReturn />
      </div>
      <div>
        <DamagedProductTable />
      </div>
      <div>
        <PurchaseReturn/>
      </div>
     
    </div>
  );
};
export default DamagedProduct;
