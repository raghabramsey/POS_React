import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import Box from '@material-ui/core/Box';
import Typography from "@material-ui/core/Typography";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import {loadAllUsers, downloadUserExcel, downloadExcel} from "../../redux/actions/user/userAction"
import CloudDownloadIcon from '@material-ui/icons/CloudDownload';
// import * as fs from 'fs'
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';

const User = () => {
  const dispatch = useDispatch();
  
  const {  allUsers,excel } = useSelector((state) => ({
    excel:state.allExcel,
    allUsers: state.allUsers,
  }));

  const [user, setUser] = useState([])

  const userExcel = async () =>{
   const data= await downloadExcel();
   console.log('excel', typeof(data))
   
   //    fs.writeFile('input.xsl', data, function(err) {
    // var file = new File(data, "hello.xlsx", {type: "application/vnd.ms-excel;charset=utf-8"});

    // var blob = new Blob([data], {type: "application/vnd.ms-excel;charset=utf-8"});
    // FileSaver.saveAs(blob, "rag.xlsx");
  // FileSaver.saveAs([data], 'df.csv')
  
//  });
  }

  useEffect(() => {
    dispatch(loadAllUsers());
  }, []);

  useEffect(() => {
    if (allUsers && allUsers.length > 0) {
      setUser(allUsers);
     
    }
  }, [allUsers]);


  const exportToCSV = (csvData, fileName) => {
    // const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    // const fileExtension = '.xlsx';

    // const ws = XLSX.utils.json_to_sheet(csvData);
    // const wb = { Sheets: { 'data': ws }, SheetNames: ['data'] };
    // const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    // const data = new Blob([excelBuffer], {type: fileType});
    // FileSaver.saveAs(data, fileName + fileExtension);
}


  return (
    <div>
        <Toolbar>
       
        
      
        <Box display='flex' flexGrow={1}>
            {/* whatever is on the left side */}
            <Typography variant="h6" id="tableTitle" component="div">
         User
        </Typography>
        </Box>
        
        <Tooltip title="Download Excel">
          <IconButton
            aria-label="Download Excel"
            onClick= {userExcel}
          >
            <CloudDownloadIcon />
          </IconButton>
        </Tooltip>
        
       
     
      </Toolbar>
      <Table size="small">
        
        <TableHead>
          <TableRow>
          <TableCell>User Name</TableCell>
            <TableCell>First Name</TableCell>
            <TableCell>Middle Name</TableCell>
            <TableCell>LastName</TableCell>
            <TableCell>User Role</TableCell>
            <TableCell>Address</TableCell>
            <TableCell>Home Phone</TableCell>
            <TableCell>Mobile Number</TableCell>
            <TableCell>Email</TableCell>
          
          </TableRow>
        </TableHead>
        <TableBody>
          {user.map((row) => (
            <TableRow key={row.UserId}>
                <TableCell>{row.UserName}</TableCell>
              <TableCell>{row.FirstName}</TableCell>
              <TableCell>{row.MiddleName}</TableCell>
              <TableCell>{row.LastName}</TableCell>
              <TableCell>{row.UserRole}</TableCell>
              <TableCell>{row.HomeAddress}</TableCell>
              <TableCell>{row.MobileNumber}</TableCell>
              <TableCell>{row.PhoneNumber}</TableCell>
              <TableCell>{row.EmailAddress}</TableCell>

        
            </TableRow>
          ))}
        </TableBody>
      
      </Table>
    </div>
  );
};

export default User;