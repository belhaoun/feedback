import React from 'react';
import List from '@material-ui/core/List';
import Product from './Product';
import Button from '@material-ui/core/Button';


class Products extends React.Component {
  state = {
    productList :  [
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
    ]
  };

  deleteProductAction = (id) => {
    const index = this.state.productList.findIndex(    
      function (elem) {
        return elem.id === id;
      }
    );
    console.log(index);
    if (index > -1) {
      this.setState(state => {
        state.productList.splice(index, 1);
        return {
          productList : state.productList
        }; 
      });
    }
  }

  addProduct = () => {
    let id = Math.random().toString(36).substring(7);
    const product = {
      id : id,
      name : "new Product",
      description : "new"
    };
    this.setState(state => {
      state.productList.push(product);
      return {
        productList : state.productList
      }; 
    });
  }
  
  render() {
    const productsHTML = [];
    
    for(let i = 0; i < this.state.productList.length; i++) {
      const product = this.state.productList[i];
      productsHTML.push(
        <Product key={product.id} 
                 id={product.id}
                 name={product.name} 
                 description={product.description}
                 deleteProductAction={this.deleteProductAction}/>
                 
      );
    }
    return (
      <div>
        <List>
        {productsHTML}
        </List>
        <Button variant="contained" color="primary" onClick={this.addProduct}>
          Add Product
        </Button>
      </div>

    );
  }
}

export default Products;
