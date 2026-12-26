import React from 'react';
import { useState } from 'react';
import CommentItem from './CommentItem.jsx';
import addNestedReply from './AddNestedReply';
import deleteNestedComment from './DeleteNestedComment';
import editNestedReply from'./EditNestedReply';

function App() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [replyText, setReplyText] = useState("");

  const sentCommentHandler = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setList((existing) => { return [...existing, { id: crypto.randomUUID(), text: text.trim(), replies: [] }] });
    setText("");
  }
  const replyHandler = (id) => {
    setActiveReplyId(id);
  }
  const submitReplyHandler = (id) => {
    if (!replyText.trim()) return;
    const newReply = {
      id: crypto.randomUUID(),
      text: replyText.trim(),
      replies: []
    }
    setList((existing) =>
     addNestedReply(existing,id, newReply)
    )
    setActiveReplyId(null);
    setReplyText("");
  }
  const deleteReplyHandler=(id)=>{
    setList((existing)=>{
    return  deleteNestedComment(existing, id);
    })
  }
  const editReplyhandler=(id, updatedText)=>{
    setList((existing)=>{return editNestedReply(existing, id, updatedText)})
  }

  return (
    <div>
      <label>Comment Box---:---</label>
      <textarea placeholder="Enter your comment" maxLength="250" onChange={(e) => setText(e.target.value)} value={text} />
      <button onClick={sentCommentHandler} >Send</button>
      <ul>
        {list.map((listItem) => (
          <CommentItem key={listItem.id} comment={listItem} 
          onReply={replyHandler} submitReplyHandler={submitReplyHandler} activeReplyId={activeReplyId}
           setReplyText={setReplyText} replyText={replyText} onDelete={deleteReplyHandler} onEdit={editReplyhandler}/>
        )
        )
        }
      </ul>
    </div>
  )
}

export default App
