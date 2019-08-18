import React from 'react';


class Comment extends React.Component {
    state = {};
  
    render() {
      const text = this.props.text;
      const id = this.props.id;

      return (
        <div>
            <p1>{id} : {text}</p1>
        </div>
      );
    }
  }
  

export default Comment;