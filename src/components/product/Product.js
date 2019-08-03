import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import './Product.css';

class Product extends React.Component {
  state = { };
  
  render() {
    const secondary = this.props.secondary;
    const primary = this.props.primary;
    return (
      <ListItem className='product-item'>
        <ListItemText
          primary={primary}
          secondary={secondary}
        />
      </ListItem>
    );
  }
}

export default Product;
