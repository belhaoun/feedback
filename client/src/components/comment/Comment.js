import React from 'react';
import './Comment.css';
import Moment from 'moment';


class Comment extends React.Component {
    state = {};

    render() {
      const date = this.props.date;
      const user = this.props.user;
      const text = this.props.text;
      const countLike = this.props.countLike || 0;
      const id = this.props.id;
      return (
        <div className='comment-item'>
            <p>{text}</p>
            <p className='comment-user'>{user}</p>
            <p className='comment-like'>Lik(s) : {countLike}</p>
            <p className='comment-date'>{Moment(date).format('d MMM YYYY')}</p>
        </div>
      );
    }
  }
  

export default Comment;