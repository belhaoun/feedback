import React from 'react';
import { connect } from 'react-redux';

class Home extends React.Component {
  state = {};

  render() {
    const { user } = this.props;
    const { authenticated } = this.props;
    return (
      <div className='home'>
        <h1 className='home-welcome-text'>FeedBack Project</h1>
        {authenticated && <p className='home-welcome-text'>Welcome <b>{user.firstName} {user.lastName}</b></p>}
        <p className='home-welcome-text'>
          Welcome to this website, where you can express your opinions about products,
          the opinions that get ranked highly are more likely to be seen by the constructor,
          so for future releases they adapt to what you wish and like.
        </p>
      </div>
    );
  }
}


function mapStoreToProps(store) {
  const user = store.auth.user || {};
 
  return { user: user, authenticated: store.auth.authenticated };
}

export default connect(mapStoreToProps, {})(Home);

















