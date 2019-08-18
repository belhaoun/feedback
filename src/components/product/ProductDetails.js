import React from 'react';
import './Product.css';
import Comments from '../comment/Comments';

class ProductDetails extends React.Component {
  state = {};

  render() {
    const commentList = [
      {
          id : '222',
          text : 'jaime pas ce produit'
      },
      {
          id : '223',
          text : 'trop cher'
      },
      {
          id : '224',
          text : 'super !!'
      },
      {
        id : '0000',
        text : 'cool !!'
      }
    ];
    console.log(this.props.match.params.id);
    const product = {
        id : 2222,
        name : "Mercedes",
        description : 'The Mercedes-AMG GT combines the fascination of an authentic sports car with segment-specific technology leadership and high practicality. With a top speed of 304 km/h and an acceleration from 0 to 100 km/h in 4.0 seconds, the Mercedes-AMG GT fits optimally into a sporty lifestyle. He expresses the essence of the performance brand AMG.' 
    };
    return (
      <div className="product-details">
          <h1 className="product-name">{product.name}</h1>
          <p>{product.description}</p>
          <h4>Comments : </h4>
          <Comments comments={commentList}/>
      </div>
    );
  }
}

export default ProductDetails;
