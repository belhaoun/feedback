import React from 'react';
import { connect } from 'react-redux';

class Home extends React.Component {
  state = {};

  render() {
    const { user } = this.props;
    return (
      <p>Welcome <b>{user.firstName} {user.lastName}</b></p>
    );
  }
}


function mapStoreToProps(store) {
  const user = store.auth.user || {};
 
  return { user: user };
}

export default connect(mapStoreToProps, {})(Home);

















