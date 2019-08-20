import React from 'react';
import List from '@material-ui/core/List';
import Comment from './Comment';
import Button from '@material-ui/core/Button';


class Comments extends React.Component {
  state = {
      comments : this.props.comments
  };

  addComment = () => {
    console.log("Click !!");
  }

  addComment = () => {
    let id = Math.random().toString(36).substring(7);
    const comment = {
      date : 'new text',
      id : id,
      user : 'new user',
      text : "new text"
    };
    this.setState(state => {
      state.comments.push(comment);
      return {
        comments : state.comments
      }; 
    });
  }

  render() {
    const comments = this.state.comments;
    const commentsHTML = [];

    for(let i = 0; i < comments.length; i++) {
        const comment = comments[i];
        commentsHTML.push(
            <Comment user={comment.user}
                     text={comment.text}
                     id={comment.id}
                     key={comment.id} 
                     date={comment.date}/>  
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
