import React from 'react';
import List from '@material-ui/core/List';
import Comment from './Comment';


class Comments extends React.Component {
  state = {};

  render() {
    const comments = this.props.comments;
    const commentsHTML = [];

    for(let i = 0; i < comments.length; i++) {
        const comment = comments[i];
        commentsHTML.push(
            <Comment text={comment.text}
                     id={comment.id} />  
        );
    }
    
    
    return (
        <div>
            <List>
                {commentsHTML}
            </List>
        </div>
      
    );
  }
}

export default Comments;
