import React from "react";
import ListItem from "@material-ui/core/ListItem";
import ListItemText from "@material-ui/core/ListItemText";
import "./Product.css";
import DeleteIcon from "@material-ui/icons/Delete";
import Fab from "@material-ui/core/Fab";
import { makeStyles } from "@material-ui/core/styles";
import Card from "@material-ui/core/Card";
import CardActionArea from "@material-ui/core/CardActionArea";
import CardActions from "@material-ui/core/CardActions";
import CardContent from "@material-ui/core/CardContent";
import CardMedia from "@material-ui/core/CardMedia";
import Button from "@material-ui/core/Button";
import Typography from "@material-ui/core/Typography";
import Products from "./Products";
import withStyles from "@material-ui/core/styles/withStyles";

const styles = theme => ({
  card: {
    width: 340
  }
});

class Product extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.deleteProduct = this.deleteProduct.bind(this);
    this.openProduct = this.openProduct.bind(this);
  }

  deleteProduct = () => {
    const id = this.props.id;
    this.props.deleteProductAction(id);
  };

  openProduct = () => {
    const id = this.props.id;
    const name = this.props.name;
    const urlProduct = "/product/" + id;
    window.location.replace(urlProduct);
  };

  render() {
    const { classes } = this.props;
    const id = this.props.id;
    let description = this.props.description;
    description = description.split(' ').slice(0,5).join(' ') + " ...";

    const name = this.props.name;
    const image = this.props.image;
    return (
      <div className='product-item'>
        <Card className={classes.card}>
          <CardActionArea onClick={this.openProduct}>
            <CardMedia
              component="img"
              alt="Contemplative Reptile"
              height="140"
              src={image}
              title="Contemplative Reptile"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="h2">
                {name}
              </Typography>
              <Typography variant="body2" color="textSecondary" component="p">
                <span className='product-description'>{description}</span>
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <Button size="small" color="primary" onClick={this.deleteProduct}>
              Delete
            </Button>
          </CardActions>
        </Card>
      </div>
    );
  }
}

export default withStyles(styles)(Product);
