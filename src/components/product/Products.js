import React from 'react';
import List from '@material-ui/core/List';
import Product from './Product';


class Products extends React.Component {
  state = { };
  
  render() {
    const productsHTML = [];
    const productList = [
      { 
        id : '1111',
        name : 'Television',
        description : 'made in Germany'
      },
      {
        id : '1112',
        name : 'Laptop',
        description : 'made in USA'

      }
    ];
    for(let i = 0; i < productList.length; i++) {
      const product = productList[i];
      productsHTML.push( <Product id={product.id} name={product.name} description={product.description}/>);
    }
    return (
      <List>
       {productsHTML}
      </List>

    );
  }
}

export default Products;
