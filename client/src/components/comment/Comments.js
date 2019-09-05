import React from 'react';
import List from '@material-ui/core/List';
import Comment from './Comment';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';

class Comments extends React.Component {
  state = {
      comments : this.props.comments,
      inputValue : ""
  };

  addComment = () => {
    if(this.state.inputValue === "") {
      return;
    }
    let id = Math.random().toString(36).substring(7);
    const comment = {
      date : new Date(),
      id : id,
      user : 'new user',
      text : this.state.inputValue
    };
    this.setState(state => {
      state.comments.push(comment);
      return {
        comments : state.comments,
        inputValue : ""
      }; 
    });
  }

  updateInputValue = (evt) => {
    this.setState({
      inputValue: evt.target.value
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
                     date={comment.date}
                     countLike={comment.countLike}/>  
        );
    }
    
    
    return (
        <div>
            <List>
                {commentsHTML}
            </List>
            
            <TextField
               id="outlined-textarea"
                label="Give your comment"
                placeholder="Write here your comment"
                multiline
                className="comment-textfield"
                margin="normal"
                variant="outlined"
                value={this.state.inputValue}
                onChange={this.updateInputValue}
            />

            {this.state.inputValue && <Button variant="contained" 
                    color="primary"
                    onClick={this.addComment}>
                Add Comment
            </Button>}
        </div>
      
    );
  }
}

export default Comments;
