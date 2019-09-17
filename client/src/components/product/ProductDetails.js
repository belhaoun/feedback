import React from 'react';
import './Product.css';
import Comments from '../comment/Comments';
import {getProduct} from '../../actions/productAction'; 
import { connect } from 'react-redux';

class ProductDetails extends React.Component {
  state = {};

  componentWillMount() {
    const {getProduct} = this.props;
    const id = this.props.match.params.id;
    getProduct(id);
  }
  
  render() {
    const { product } = this.props;
    const id = this.props.match.params.id;
    
    return (
      <div className="product-details">
          <h1 className="product-name">{product.name}</h1>
          <img src="https://cdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s9-1.jpg" alt="Product image"></img>
          <p>{product.description}</p>
          <h4>Comments : </h4>
          <Comments idProduct={id} />
      </div>
    );
  }
}

function getDataFromStore(store) {
  return {
    product : store.productData.product || {}
  };
}

export default connect(getDataFromStore, {getProduct})(ProductDetails);
