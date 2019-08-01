import React from 'react';
import List from '@material-ui/core/List';
import Product from './Product';


function generate(element) {
  return [0, 1, 2].map(value =>
    React.cloneElement(element, {
      key: value,
    }),
  );
}

class Products extends React.Component {
  state = { };
  
  render() {
    return (
      <List>
        {generate(
          <Product>
          </Product>,
        )}
      </List>

    );
  }
}

export default Products;
