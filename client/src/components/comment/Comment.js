import React from 'react';
import './Comment.css';
import Moment from 'react-moment';


class Comment extends React.Component {
  state = {};

  render() {
    const creationDate = this.props.creationDate;
    const nameUser = this.props.nameUser;
    const text = this.props.text;
    const countLike = this.props.countLike || 0;
    const id = this.props.id;
    return (
      <div className='comment-item'>
        <p>{text}</p>
        <p className='comment-user'>{nameUser}</p>
        <p className='comment-like'>Lik(s) : {countLike}</p>
        <p className='comment-date'>
          <Moment format="YYYY/MM/DD">
            {creationDate}
          </Moment>
        </p>
      </div>
    );
  }
}


export default Comment;

//Moment(creationDate).format('d MMM YYYY')