import React, { Component } from 'react';
import { Router, Route, Switch } from 'react-router-dom';

import history from './history';

import Home from "./components/Home";
import Menu from "./components/Menu";
import Error from "./components/Error";
import Navigation from "./components/Navigation";
import Login from "./components/authentication/Login";
import Products from "./components/product/Products";
import ProductDetails from "./components/product/ProductDetails";
import "./App.css";
import MuiThemeProvider from 'material-ui/styles/MuiThemeProvider'
import SignUp from './components/authentication/SignUp';


class App extends Component {
  render() {
    return (
      <MuiThemeProvider>
        <Router history={history}>
          <div>
            <Navigation />
            <div className="app-wrapper">
              <div className="app-menu">
                <Menu />
              </div>
              <div className="app-page">
                <Switch>
                  <Route path="/" component={Home} exact />
                  <Route path="/login" component={Login} />
                  <Route path="/signup" component={SignUp} />
                  <Route path="/products" component={Products} />
                  <Route path="/product/:id" component={ProductDetails} />
                  <Route component={Error} />
                </Switch>
              </div>
            </div>
          </div>
        </Router>
      </MuiThemeProvider>
    );
  }
};

export default App; 