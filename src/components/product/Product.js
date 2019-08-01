import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';

class Product extends React.Component {
  state = { };
  
  render() {
    const secondary = this.props.secondary;
    const primary = this.props.primary;
    return (
      <ListItem>
        <ListItemText
          primary={primary}
          secondary={secondary}
        />
      </ListItem>
    );
  }
}

export default Product;
