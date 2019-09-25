import React from 'react';
import List from '@material-ui/core/List';
import Comment from './Comment';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import { connect } from 'react-redux';
import {getCommentList, addNewComment} from '../../actions/commentAction';



class Comments extends React.Component {
  state = {
      inputValue : ""
  };

  addComment = () => {
    if(!this.props.authenticated) {
      return;
    }
    if(this.state.inputValue === "") {
      return;
    }
    const idProduct = this.props.idProduct;
    const idUser = this.props.user._id.$oid;
    const fullName = this.props.user.firstName + ' ' + this.props.user.lastName;
    const comment = {
      idProduct : idProduct,
      idUser : idUser,
      text : this.state.inputValue,
      nameUser : fullName,
      creationDate : new Date(),
      likeUsers: []
    };
 
    const { addNewComment } = this.props;
    addNewComment(comment);
    this.setState({
      inputValue: ""
    });
  }

  updateInputValue = (evt) => {
    this.setState({
      inputValue: evt.target.value
    });
  }

  componentWillMount() {
    const { getCommentList } = this.props;
    const idProduct = this.props.idProduct;
    getCommentList(idProduct);
  }

  

  render() {
    const comments = this.props.commentList;
    return (
        <div>
            <List>
                {comments && comments.map(comment => <Comment 
                     nameUser={comment.nameUser}
                     text={comment.text}
                     id={comment._id.$oid}
                     key={comment._id.$oid} 
                     creationDate={comment.creationDate}
                     idUser={comment.idUser}
                     countLike={comment.likeUsers ? comment.likeUsers.length: 0}/>)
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
    commentList: store.commentData.commentList || [],
    user: store.auth.user,
    authenticated: store.auth.authenticated
  };
}

export default connect(getDataFromStore, { getCommentList, addNewComment})(Comments);

