import React from 'react';
import List from '@material-ui/core/List';
import Product from './Product';
import Button from '@material-ui/core/Button';
import { getProductList, addNewProduct, deleteProduct, searchProduct } from '../../actions/productAction';
import { connect } from 'react-redux';
import TextField from '@material-ui/core/TextField';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import SearchBar from 'material-ui-search-bar'
import { DropzoneArea } from 'material-ui-dropzone'

class Products extends React.Component {
  state = {
    name: "",
    description: "",
    open: false,
    searchText: "",
    image: {}
  };

  handleChange(files) {
    const file = files[0];
    const image = {
      'lastModified': file.lastModified,
      'lastModifiedDate': file.lastModifiedDate,
      'name': file.name,
      'size': file.size,
      'type': file.type
    };
    console.log("-----------", file);
    console.log("-------------", image);
    this.setState({
      image: image
    });
  }

  updateInputValue = (evt) => {
    this.setState({
      [evt.target.id]: evt.target.value
    });
  }

  updateInputSearchValue = (text) => {
    this.setState({
      searchText: text
    });
  }

  setOpen = (value) => {
    this.setState({
      open: value
    });
  }

  handleClickOpen = () => {
    this.setOpen(true);
  }

  handleClose = () => {
    this.setOpen(false);
  }

  searchProductList = () => {
    const text = this.state.searchText;
    const { searchProduct } = this.props;
    searchProduct(text);
  }

  addProduct = () => {
    const product = {
      name: this.state.name,
      description: this.state.description,
      image: this.state.image
    };
    const { addNewProduct } = this.props;
    addNewProduct(product);
    this.handleClose();
    this.setState({
      name: "",
      description: "",
      image: {}
    });

  }

  componentWillMount() {
    const { getProductList } = this.props;
    getProductList();
  }

  render() {
    const { deleteProduct, productList } = this.props;
    return (

      <div>
        <div className='products-search'>
          <SearchBar
            value={this.state.searchText}
            onChange={this.updateInputSearchValue}
            onRequestSearch={this.searchProductList}
          />
        </div>

        <div className='products-container'>
            {productList.map(product => <Product key={product._id.$oid}
              id={product._id.$oid}
              name={product.name}
              description={product.description}
              deleteProductAction={deleteProduct} />)
            }
        </div>

        <Button variant="contained"
          color="primary"
          onClick={this.handleClickOpen}>
          Add Product
        </Button>
        <Dialog open={this.state.open} onClose={this.handleClose}>
          <DialogTitle>Product</DialogTitle>
          <DialogContent>
            <DialogContentText>

            </DialogContentText>
            <TextField
              autoFocus
              margin="dense"
              id="name"
              label="Name"
              type="name"
              value={this.state.name}
              onChange={this.updateInputValue}
              fullWidth
            />
            <TextField
              autoFocus
              margin="dense"
              id="description"
              label="Description"
              type="description"
              multiline
              value={this.state.description}
              onChange={this.updateInputValue}
              fullWidth
            />
            <DropzoneArea
              onChange={this.handleChange.bind(this)}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={this.handleClose} color="primary">
              Cancel
            </Button>
            {this.state.name && this.state.description && <Button onClick={this.addProduct.bind(this)} color="primary">
              Save
            </Button>}
          </DialogActions>
        </Dialog>
      </div>
    );
  }
}

function getDataFromStore(store) {
  return {
    productList: store.productData.productList || []
  };
}


export default connect(getDataFromStore, { getProductList, addNewProduct, deleteProduct, searchProduct })(Products);

