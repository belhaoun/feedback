import React from 'react';
import './Comment.css';
import Moment from 'react-moment';
import ThumbUpIcon from "@material-ui/icons/ThumbUp";
import { connect } from 'react-redux';
import {likeComment} from '../../actions/commentAction';


class Comment extends React.Component {
  state = {};

  onClickLike= () => {
    const id = this.props.id;
    const user = this.props.user;
    const idUser = user._id.$oid;

    this.props.likeComment({
      id: id,
      idUser: idUser
    });
  }

  render() {
    const creationDate = this.props.creationDate;
    const nameUser = this.props.nameUser;
    const text = this.props.text;
    const countLike = this.props.countLike || 0;
    const id = this.props.id;
    return (
      <div className='comment-wrapper'>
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
        <div className='comment-like-icon-container'>
          <ThumbUpIcon 
            onClick={this.onClickLike}
            className='comment-like-icon'>
          </ThumbUpIcon>
        </div>
      </div>
    );
  }
}

function getDataFromStore(store) {
  return {
    user: store.auth.user
  };
}

export default connect(getDataFromStore, { likeComment })(Comment);
