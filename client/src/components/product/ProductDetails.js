import React from 'react';
import './Product.css';
import Comments from '../comment/Comments';

class ProductDetails extends React.Component {
  state = {};

  render() {

    const product = {
      name : "Mercesedes",
      description : "good"

    };
    return (
      <div className="product-details">
          <h1 className="product-name">{product.name}</h1>
          <p>{product.description}</p>
          <h4>Comments : </h4>
          <Comments comments={product.comments}/>
      </div>
    );
  }
}

export default ProductDetails;
