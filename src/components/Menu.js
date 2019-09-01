import React from 'react';
import MenuItem from '@material-ui/core/MenuItem';
import MenuList from '@material-ui/core/MenuList'; 

class Menu extends React.Component {
  constructor(props) {
    super(props);
    this.state = {}; 
  }

  goToProducts = () => {
      console.log("products");
      const urlProducts = "/products";
      window.location.replace(urlProducts);
  }
  

  render() {  
    return (
        <MenuList>
            <MenuItem>Profile</MenuItem>
            <MenuItem onClick={this.goToProducts}>Products </MenuItem>
        </MenuList>
    );
  }
}

export default Menu;
