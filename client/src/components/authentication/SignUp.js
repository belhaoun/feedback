import React, { Component } from 'react';
import Avatar from '@material-ui/core/Avatar';
import Button from '@material-ui/core/Button';
import CssBaseline from '@material-ui/core/CssBaseline';
import FormControl from '@material-ui/core/FormControl';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import PermIdentityIcon from '@material-ui/icons/PermIdentity';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import withStyles from '@material-ui/core/styles/withStyles';
import { connect } from 'react-redux';

import { signUp } from '../../actions/authentication';

const styles = theme => ({
  layout: {
    width: 'auto',
    display: 'block', // Fix IE 11 issue.
    marginLeft: theme.spacing.unit * 3,
    marginRight: theme.spacing.unit * 3,
    [theme.breakpoints.up(400 + theme.spacing.unit * 3 * 2)]: {
      width: 400,
      marginLeft: 'auto',
      marginRight: 'auto',
    },
  },
  paper: {
    marginTop: theme.spacing.unit * 8,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: `${theme.spacing.unit * 2}px ${theme.spacing.unit * 3}px ${theme.spacing.unit * 3}px`,
  },
  avatar: {
    margin: theme.spacing.unit,
    backgroundColor: theme.palette.secondary.main,
  },
  form: {
    width: '100%', // Fix IE 11 issue.
    marginTop: theme.spacing.unit,
  },
  submit: {
    marginTop: theme.spacing.unit * 3,
  },
});


class SignUp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      lastName:'',
      firstName:'',
      email: '',
      password: ''
    };
    this.onChange = this.onChange.bind(this);
    this.onSignUp = this.onSignUp.bind(this);
  }

  onChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  onSignUp() {
    const user = this.state;
    this.props.signUp(user);
  }

  render() {
    const { classes } = this.props;
    return (
      <React.Fragment>
        <CssBaseline />
        <main className={classes.layout}>
          <Paper className={classes.paper}>
            <Avatar className={classes.avatar}>
              <PermIdentityIcon />
            </Avatar>
            <Typography component="h1" variant="h5">
              Sign up
            </Typography>
            <form className={classes.form}
              onSubmit={this.onSubmit}>
              <FormControl margin="normal" fullWidth>
                <InputLabel htmlFor="lastName">Last Name</InputLabel>
                <Input id="lastName" name="lastName" autoComplete="lastName" autoFocus
                  onChange={this.onChange} />
              </FormControl>
              <FormControl margin="normal" fullWidth>
                <InputLabel htmlFor="lastName">First Name</InputLabel>
                <Input id="firstName" name="firstName" autoComplete="firstName" autoFocus
                  onChange={this.onChange} />
              </FormControl>
              <FormControl margin="normal" fullWidth>
                <InputLabel htmlFor="email">Email Address</InputLabel>
                <Input id="email" name="email" autoComplete="email" autoFocus
                  onChange={this.onChange} />
              </FormControl>
              <FormControl margin="normal" required fullWidth>
                <InputLabel htmlFor="password">Password</InputLabel>
                <Input
                  name="password"
                  type="password"
                  id="password"
                  autoComplete="current-password"
                  onChange={this.onChange}
                />
              </FormControl>
              <Button
                fullWidth
                variant="contained"
                color="primary"
                className={classes.submit}
                onClick={this.onSignUp}
              >
                Save
            </Button>
            <p className="login-error">{this.props.error}</p>
            </form>
          </Paper>
        </main>
      </React.Fragment>
    );


  }

}

function mapStoreToProps(store) {
  const error = store.auth.error;

  return { error: error };
}

export default connect(mapStoreToProps, { signUp })(withStyles(styles)(SignUp));