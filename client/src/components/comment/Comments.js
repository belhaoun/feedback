import React from 'react';
import List from '@material-ui/core/List';
import Comment from './Comment';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import { connect } from 'react-redux';
import {getCommentList} from '../../actions/commentAction';



class Comments extends React.Component {
  state = {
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
    /*this.setState(state => {
      state.comments.push(comment);
      return {
        comments : state.comments,
        inputValue : ""
      }; 
    });*/
  }

  updateInputValue = (evt) => {
    this.setState({
      inputValue: evt.target.value
    });
  }

  componentWillMount() {
    const { getCommentList } = this.props;
    const idProduct = "5d7ac74f1922905f84efc129";
    getCommentList(idProduct);
  }


  render() {
    const comments = this.props.commentList;
    return (
        <div>
            <List>
                {comments && comments.map(comment => <Comment user={comment.user}
                     text={comment.text}
                     id={comment._id.$oid}
                     key={comment._id.$oid} 
                     date={comment.date}
                     countLike={comment.countLike}/>)
        }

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

function getDataFromStore(store) {
  return {
    commentList: store.commentData.commentList || []
  };
}

export default connect(getDataFromStore, { getCommentList})(Comments);

