import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import './Product.css';

class Product extends React.Component {
  state = { };

  openProduct = () => {
    const id = this.props.id;
    const name = this.props.name;
    console.log("id : " + id + " name : " + name);
  }
  
  render() {
    const id = this.props.id;
    const description = this.props.description;
    const name = this.props.name;
    return (
      <ListItem className='product-item' onClick={this.openProduct}>
        <ListItemText
          primary={name}
          secondary={description}
        />
      </ListItem>
    );
  }
}

export default Product;
