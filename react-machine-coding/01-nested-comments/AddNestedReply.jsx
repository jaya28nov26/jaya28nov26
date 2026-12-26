export default function AddNestedReply(comments, parentId, newComment){
    return comments.map((comment)=>{
        if(comment.id===parentId){
            return {...comment, replies:[...comment.replies, newComment]}
        }
        return{
            ...comment,
            replies:AddNestedReply(comment.replies, parentId, newComment)
        }
    })
}