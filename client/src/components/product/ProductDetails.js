import React from 'react';
import './Product.css';
import Comments from '../comment/Comments';

class ProductDetails extends React.Component {
  state = {};

  render() {

    const product = {
        id : 2222,
        name : "Mercedes",
        description : 'The Mercedes-AMG GT combines the fascination of an authentic sports car with segment-specific technology leadership and high practicality. With a top speed of 304 km/h and an acceleration from 0 to 100 km/h in 4.0 seconds, the Mercedes-AMG GT fits optimally into a sporty lifestyle. He expresses the essence of the performance brand AMG.',
        comments : [
          {
              date : new Date(),
              id : '222',
              user : 'badr',
              text : 'jaime pas ce produit',
              countLike : 5
          },
          {   
              date : new Date(),
              id : '223',
              user : 'amine',
              text : 'trop cher',
              countLike : 6
          },
          {   
              date : new Date(),
              id : '224',
              user : 'abdrahman',
              text : 'super !!',
              countLike : 7
          }
        ]  
    };
    return (
      <div className="product-details">
          <h1 className="product-name">{product.name}</h1>
          <p>{product.description}</p>
          <p>{product.countLike}</p>
          <h4>Comments : </h4>
          <Comments comments={product.comments}/>
      </div>
    );
  }
}

export default ProductDetails;
