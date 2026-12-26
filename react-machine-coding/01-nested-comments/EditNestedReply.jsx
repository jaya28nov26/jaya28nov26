export default function EditNestedReply(comments, targetId, updatedText){
    return comments.map((comment)=>{
         if(comment.id===targetId){
            return {
                ...comment, text: updatedText
            }
         }
         return{
            ...comment, replies: EditNestedReply(comment.replies, targetId, updatedText)
         }
        })

}