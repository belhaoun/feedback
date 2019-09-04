import React from 'react';
import List from '@material-ui/core/List';
import Product from './Product';
import Button from '@material-ui/core/Button';
import { getProductList, addNewProduct, deleteProduct } from '../../actions/productAction'; 
import { connect } from 'react-redux';


class Products extends React.Component {
  state = {};

  addProduct = () => {
    let id = Math.random().toString(36).substring(7);
    const product = {
      id : id,
      name : "new Product",
      description : "new"
    };
    // addNewProduct(product)
    const {addNewProduct} = this.props;
    addNewProduct(product);
  }

  componentWillMount() {
    const {getProductList} = this.props;
    getProductList();
  }
  
  render() {
    console.log(this.props.productList);
    const productsHTML = [];
    
    const {deleteProduct} = this.props;

    for(let i = 0; i <  this.props.productList.length; i++) {
      const product =  this.props.productList[i];
      productsHTML.push(
        <Product key={product._id.$oid} 
                 id={product._id.$oid}
                 name={product.name} 
                 description={product.description}
                 deleteProductAction={deleteProduct}/>
                 
      );
    }
    return (
      <div>
        <List>
        {productsHTML}
        </List>
        <Button variant="contained"
                color="primary" 
                onClick={this.addProduct}>
          Add Product
        </Button>
      </div>

    );
  }
}

function mapStateToProps(store) {

  return {
    productList : store.productData.productList || []
  };
}


export default connect(mapStateToProps, { getProductList, addNewProduct, deleteProduct })(Products);

