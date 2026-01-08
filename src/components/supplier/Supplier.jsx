import React, { useState, useEffect } from "react";
import SupplierTable from "./SupplierTable";
import PostSupplier from "./PostSupplier";
const Supplier = () => {
    return (
      <div>
        <div>
          <PostSupplier />
        </div>
        <div>
          <SupplierTable />
        </div>
      </div>
    );
  };
  export default Supplier;