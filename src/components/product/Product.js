import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import List from '@material-ui/core/List';


class Product extends React.Component {
  state = { };
  
  render() {
    return (
      <ListItem>
        <ListItemText
          primary="Single-line item"
          secondary={'Badr'}
        />
      </ListItem>
    );
  }
}

export default Product;
