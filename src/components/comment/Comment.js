import React from 'react';
import './Comment.css';


class Comment extends React.Component {
    state = {};
  
    render() {
      const text = this.props.text;
      const id = this.props.id;

      return (
        <div className='comment-item'>
            <p1>{text}</p1>
        </div>
      );
    }
  }
  

export default Comment;