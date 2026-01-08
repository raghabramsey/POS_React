import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import { useTheme } from "@material-ui/core/styles";
import Button from "@material-ui/core/Button";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Label,
  ResponsiveContainer,
} from "recharts";
import Title from "./Title";
import {  loadAllDailySalesReport } from "../../redux/actions/report/reportAction";

const Chart= () =>{
  const theme = useTheme();
  const dispatch = useDispatch();
  const [date, setDate] = useState({
    day: 3,
    month:2,
    year: 2021
  })
  const {  allReport } = useSelector((state) => ({
    allReport: state.allReport,
  }));
  console.log("allDailySalesReport", date.day);
  useEffect(() => {
    dispatch(loadAllDailySalesReport(date.year,date.month,date.day));
  }, []);
  // useEffect(() => {
  //   dispatch(loadAllDailySalesReport(date.year,date.month,date.day));
  // }, date);
 const getReport=(()=>{
    dispatch(loadAllDailySalesReport(date.year,date.month,date.day));
  })
  return (
    <React.Fragment>
       <Toolbar>
       <Title>Daily Sales Report</Title>

        
       
       <form>
        
        <TextField
          type="number"
          id="outlined-basic"
          variant="outlined"
          name="day"
          label="day"
          size="small"
          style={{ width: 120 }}
          onChange={(e) =>{
            const val= e.target.value;

            setDate( prevState => {
              return {...prevState, day: val}
            })
          } }
        />
      </form>
      <form>
        
        <TextField
          type="number"
          id="outlined-basic"
          variant="outlined"
          name="day"
          label="month"
          size="small"
          style={{ width: 100, padding: "10px" }}
          onChange={(e) =>{
            const val= e.target.value;

            setDate( prevState => {
              return {...prevState, month: val}
            })
          } }
        />
      </form>
     <form>
     <Button
          variant="contained"
          color="primary"
          component="span"
          onClick={getReport}
        >
          {" "}
          Search{" "}
        </Button>
        </form> 
      </Toolbar>
     
      
      <ResponsiveContainer>
        <LineChart
          data={allReport}
          margin={{
            top: 16,
            right: 16,
            bottom: 0,
            left: 24,
          }}
        >
          <XAxis dataKey="Hour" stroke={theme.palette.text.secondary} />
          <YAxis stroke={theme.palette.text.secondary}>
            <Label
              angle={270}
              position="left"
              style={{ textAnchor: "middle", fill: theme.palette.text.primary }}
            >
              Sales NPR
            </Label>
          </YAxis>
          <Line
            type="monotone"
            dataKey="TotalAmount"
            stroke={theme.palette.primary.main}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </React.Fragment>
  );
}

export default Chart;