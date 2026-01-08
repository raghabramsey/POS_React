import React, { useState, useEffect } from "react";


import PostProductEntry from "./PostProductEntry";
import ProductEntryTable from "./ProductEntryTable";


const ProductEntry = () => {
    var body={
        
        "width":  "100%",
        "hight" : "100%"
    }
    var container = {
		display: 'flex',
		'flex-wrap': 'wrap',
		'justify-content': 'center'
	};
	var child = {
		flex: '1 1 150px',
		
		margin: '5px'
	};
	var center = {
		display: 'grid',
		'place-items': 'center'
	};
	
    return(
        <div style={body}>
            <div>
            <div>
                <PostProductEntry/>
            </div>
            <div>
                <ProductEntryTable/>
            </div>

            </div>
           
            
        </div>
    )
}

export default ProductEntry;