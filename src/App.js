
import './App.css';
import LoginForm from './components/LoginForm';
import SortingSelecting from './components/example/SortingSelecting';
import Dashboard from './components/dashboard/dashboard';
import { Switch, BrowserRouter, Route, Redirect } from 'react-router-dom';
import StockTableMobile from './components/stock/StockTableMobile';
import ProtectedRoute from './routes/protectedRoute';

function App() {

  return   <BrowserRouter>
  <Switch>
    <Route exact path='/LoginForm' component={LoginForm}/>
    <ProtectedRoute exact path='/Dashboard' component={Dashboard}/>
    <ProtectedRoute exact path='/Stm' component={StockTableMobile}/>
 
    <Route  path='/SortingSelecting' component={SortingSelecting}/>
    <Redirect form='/' to='/LoginForm'/>
  </Switch>
  </BrowserRouter>;
}

export default App;

