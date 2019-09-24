import React from "react";
import "./Product.css";
import Comments from "../comment/Comments";
import { getProduct } from "../../actions/productAction";
import { connect } from "react-redux";

class ProductDetails extends React.Component {
  state = {};

  componentWillMount() {
    const { getProduct } = this.props;
    const id = this.props.match.params.id;
    getProduct(id);
  }

  render() {
    const { product } = this.props;
    const id = this.props.match.params.id;

    return (
      <div className="product-details">
      <div className="product-details-container">
        <div className="product-details-content">
          <h1 className="product-details-name">{product.name}</h1>
          <p className='product-details-description'>{product.description}</p>
        </div>
          <img className="product-details-image" src={product.image} alt="Product image"></img>
      </div>
          <h4>Comments : </h4>
          <Comments idProduct={id} />
      </div>
    );
  }
}

function getDataFromStore(store) {
  return {
    product: store.productData.product || {}
  };
}

export default connect(
  getDataFromStore,
  { getProduct }
)(ProductDetails);
