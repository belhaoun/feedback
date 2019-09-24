import React from "react";
import MenuItem from "@material-ui/core/MenuItem";
import MenuList from "@material-ui/core/MenuList";

class Menu extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  goToHome = () => {
    const urlHome = "/";
    window.location.replace(urlHome);
  };

  goToProducts = () => {
    const urlProducts = "/products";
    window.location.replace(urlProducts);
  };

  render() {
    return (
      <div className="menu">
        <MenuList>
          <MenuItem onClick={this.goToHome}>Home</MenuItem>
          <MenuItem onClick={this.goToProducts}>Products</MenuItem>
        </MenuList>
      </div>
    );
  }
}

export default Menu;
