import { rgbToHex } from "@material-ui/core";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import StockTable from "./StockTable";
import UpdatePrice from "./UpdatePrice";

const Stock = () => {
  var body = {
    height:"100%",
    width: "100%",
    
  };
  return (
    <div style={body}>
      <div>
        <UpdatePrice />
      </div>
      <div>
        <StockTable />
      </div>
    </div>
  );
};
export default Stock;
