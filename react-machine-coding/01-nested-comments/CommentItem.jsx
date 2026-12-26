import React from 'react';
import { useState } from 'react';

const CommentItem = ({ comment, onReply, submitReplyHandler, replyText, setReplyText, activeReplyId, onDelete, onEdit }) => {
    const [editingId, setEditingId] = useState(null);
    const [editingText, setEditingText] = useState("");
    const editHandler = (listItem) => {
        setEditingId(listItem.id);
        setEditingText(listItem.text);
    }
    const saveEditHandler=(id)=>{
      if (!editingText.trim()) return;
        onEdit(id, editingText.trim());
        setEditingId(null);
        setEditingText("");
    }
    return (
        <li>
            <button onClick={() => onReply(comment.id)}>Reply</button>
            <button onClick={() => onDelete(comment.id)}>Delete</button>
            <button onClick={()=>editHandler(comment)}>Edit</button>
            {editingId === comment.id ? (
                <>
                    <textarea maxLength='200' value={editingText} onChange={(e) => setEditingText(e.target.value)} />
                    <button onClick={() => saveEditHandler(comment.id)}>Save</button>
                </>
            ) : (<span>{comment.text}</span>)}
            {(activeReplyId === comment.id) && <><textarea placeholder="Enter your reply" value={replyText}
                onChange={(e) => setReplyText(e.target.value)} maxLength={100} />

                <button disabled={!replyText.trim()} onClick={() => submitReplyHandler(comment.id)}>Submit Reply</button>

            </>}
            <ul>
                {comment.replies.map((reply) => {
                    return <CommentItem key={reply.id} comment={reply} onReply={onReply} submitReplyHandler={submitReplyHandler}
                        activeReplyId={activeReplyId} setReplyText={setReplyText} replyText={replyText} onDelete={onDelete} onEdit={onEdit} />
                })}
            </ul>
        </li>
    )
}
export default CommentItem;