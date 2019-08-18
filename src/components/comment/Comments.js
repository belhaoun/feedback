import React from 'react';
import List from '@material-ui/core/List';
import Comment from './Comment';
import Button from '@material-ui/core/Button';


class Comments extends React.Component {
  state = {};

  addComment = () => {
    console.log("Click !!");
  }

  render() {
    const comments = this.props.comments;
    const commentsHTML = [];

    for(let i = 0; i < comments.length; i++) {
        const comment = comments[i];
        commentsHTML.push(
            <Comment text={comment.text}
                     id={comment.id}
                     key={comment.id} />  
        );
    }
    
    
    return (
        <div>
            <List>
                {commentsHTML}
            </List>
            <Button variant="contained" 
                    color="primary"
                    onClick={this.addComment}>
                Add Comment
            </Button>
        </div>
      
    );
  }
}

export default Comments;
