import React from 'react';
import List from '@material-ui/core/List';
import Comment from './Comment';


class Comments extends React.Component {
  state = {};

  render() {
    const commentList = [
        {
            id : '222',
            text : 'jaime pas ce produit'
        },
        {
            id : '223',
            text : 'trop cher'
        },
        {
            id : '224',
            text : 'super !!'
        }
    ];
    const commentsHTML = [];

    for(let i = 0; i < commentList.length; i++) {
        const comment = commentList[i];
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
