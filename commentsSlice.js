import {createSlice} from '@reduxjs/toolkit';
const commentsSlice=createSlice({
    name:'comments',
    initialState:[],
    reducers:{
        addComment:(state,action)=>{
            state.push({
                ...action.payload,
                id:Date.now().toString(),
                timeStamp:new Date().toISOString(),
                likes:0,
            });
        },
        likeComment:(state,action)=>{
            const comment=state.find((c)=>c.id===action.payload.id);
            if(comment){
                comment.likes+=1;
            }
        }
    },
});
export const {addComment,likeComment}=commentsSlice.actions;
export default commentsSlice.reducer;