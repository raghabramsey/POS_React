import React from "react";
import { TableFooter, TableRow, TablePagination } from "@material-ui/core";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";

const TablePaging = ({ pageChange, page, pageSize, totalItem }) => {

  const orderDir = ["ASC", "DESC"];
  var container = {
    display: "flex",
  };
  var child = {
    flex: 1,
    padding: 5,
  };
  return (
    <TableFooter>
      <TableRow>
        {/* <div style={container}>
          <div style={child}>
            <Autocomplete
              id="combo-box-demo"
              name="productDetailId"
              options={orderBy}
              size="small"
              style={{ width: 120 }}
              getOptionLabel={(option) => option}
        
              renderInput={(params) => (
                <TextField {...params} label="order By" variant="outlined" />
              )}
            />
          </div>
          <div style={child}>
            <Autocomplete
              id="combo-box-demo"
              name="productDetailId"
              options={orderDir}
              size="small"
              style={{ width: 120 }}
              getOptionLabel={(option) => option}
            
              renderInput={(params) => (
                <TextField {...params} label="Order Dir" variant="outlined" />
              )}
            />
          </div>
        </div> */}

        <TablePagination
          count={totalItem}
          labelRowsPerPage=""
          rowsPerPage={pageSize}
          page={page}
          onChangePage={pageChange}
          // onChangeRowsPerPage={handleChangeRowsPerPage}
        />
      </TableRow>
    </TableFooter>
  );
};

export default TablePaging;
