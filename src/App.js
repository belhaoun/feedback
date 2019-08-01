import React, { Component } from 'react';
import { Router, Route, Switch } from 'react-router-dom';

import history from './history';

import Home from "./components/Home";
import Error from "./components/Error";
import Navigation from "./components/Navigation";
import Login from "./components/authentication/Login";
import Products from "./components/product/Products";

class App extends Component {
  render() {
    return (
      <Router history={history}>
        <div>
          <Navigation />
          <Switch>
            <Route path="/" component={Home} exact />
            <Route path="/login" component={Login} />
            <Route path="/products" component={Products} />
            <Route component={Error} />
          </Switch>
        </div>
      </Router>
    );
  }
};

export default App; 