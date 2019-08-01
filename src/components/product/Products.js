import React from 'react';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import List from '@material-ui/core/List';


function generate(element) {
  return [0, 1, 2].map(value =>
    React.cloneElement(element, {
      key: value,
    }),
  );
}

class Products extends React.Component {
  state = { };
  
  render() {
    return (
      <List>
        {generate(
          <ListItem>
            <ListItemText
              primary="Single-line item"
              secondary={'Secondary text'}
            />
          </ListItem>,
        )}
      </List>
      
    );
  }
}

export default Products;
