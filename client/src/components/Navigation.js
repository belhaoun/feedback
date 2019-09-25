import React from "react";
import PropTypes from "prop-types";
import AppBar from "@material-ui/core/AppBar";
import Button from "@material-ui/core/Button";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import { withStyles } from "@material-ui/core/styles";
import { Link } from "react-router-dom";
import { connect } from "react-redux";

import { signout } from "../actions/authentication";

const styles = theme => ({
  appBar: {
    position: "static"
  },
  toolbarTitle: {
    flex: 1
  }
});

const MyLink = props => <Link to="/login" {...props} />;
const LinkSignUp = props => <Link to="/signup" {...props} />;

class PrimarySearchAppBar extends React.Component {
  state = {};

  render() {
    const { classes, signout, authenticated } = this.props;

    return (
      <AppBar color="default" className={classes.appBar}>
        <Toolbar>
          <Typography
            variant="h6"
            color="inherit"
            noWrap
            className={classes.toolbarTitle}
          >
            Product feedback
          </Typography>

          {!authenticated && (
            <div className="navigation-login-button">
              <Button color="primary" variant="outlined" component={MyLink}>
                Login
              </Button>
            </div>
          )}
          {!authenticated && (
            <Button color="primary" variant="outlined" component={LinkSignUp}>
              Sign up
            </Button>
          )}
          {authenticated && (
            <Button color="primary" variant="outlined" onClick={signout}>
              Logout
            </Button>
          )}
        </Toolbar>
      </AppBar>
    );
  }
}

PrimarySearchAppBar.propTypes = {
  classes: PropTypes.object.isRequired
};

function mapStateToProps(state) {
  return { authenticated: state.auth.authenticated };
}

export default connect(
  mapStateToProps,
  { signout }
)(withStyles(styles)(PrimarySearchAppBar));
