export default function DeleteNestedComment(comments, targetId){
    return comments.filter((comment)=>comment.id!==targetId).map((comment)=>{
        return {
            ...comment, replies:DeleteNestedComment(comment.replies, targetId)
        }
    })
}