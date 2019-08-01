import React from 'react';
import List from '@material-ui/core/List';
import Product from './Product';


class Products extends React.Component {
  state = { };
  
  render() {
    const products = [];
    for(let i = 0; i < 10; i++) {
      products.push( <Product primary={'Primary '+ i} secondary={'Secondary '+ i}/>);
    }
    return (
      <List>
       {products}
      </List>

    );
  }
}

export default Products;
