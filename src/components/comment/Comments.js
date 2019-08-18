import React from 'react';
import List from '@material-ui/core/List';

class Comments extends React.Component {
  state = {};


  render() {
    const commentsHTML = [];

    for(let i = 0; i < 10; i++) {
        commentsHTML.push(
            <p>Comment {i + 1}</p>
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
