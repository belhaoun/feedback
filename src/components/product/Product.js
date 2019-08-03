import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import './Product.css';
import DeleteIcon from '@material-ui/icons/Delete';
import Fab from '@material-ui/core/Fab';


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
      <div className='product-item'>
        <ListItem onClick={this.openProduct}>
          <ListItemText
            primary={name}
            secondary={description}
          />
        </ListItem>
        <Fab disabled aria-label="delete" className='product-button-delete'>
          <DeleteIcon />
        </Fab>
      </div>
    );
  }
}

export default Product;
