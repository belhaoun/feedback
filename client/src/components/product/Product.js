import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import './Product.css';
import DeleteIcon from '@material-ui/icons/Delete';
import Fab from '@material-ui/core/Fab';


class Product extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.deleteProduct = this.deleteProduct.bind(this);
    this.openProduct = this.openProduct.bind(this);
  }

  deleteProduct = () => {
    console.log("------1------");
    const id = this.props.id;
    this.props.deleteProductAction(id);
  }

  openProduct = () => {
    const id = this.props.id;
    const name = this.props.name;
    console.log("id : " + id + " name : " + name);
    const urlProduct = "/product/" + id;
    console.log("je vais ouvrie ce chemain",urlProduct);
    window.location.replace(urlProduct);
  }

  render() {
    const id = this.props.id;
    const description = this.props.description;
    const name = this.props.name;
    return (
      <div className='product-item'>
        <ListItem onClick={this.openProduct}>
          <ListItemText
            primary={name}
            secondary={description}
          />
        </ListItem>
        <DeleteIcon 
          className='product-button-delete' 
          onClick={this.deleteProduct} />
      </div>
    );
  }
}

export default Product;
