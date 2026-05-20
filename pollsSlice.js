import {createSlice} from '@reduxjs/toolkit';
const pollsSlice = createSlice({
    name:'polls',
    initialState:[],
    reducers:{
        vote:(state,action)=>{
            const {showId,type,value}=action.payload;
            const existing=state.find((p)=>p.showId===showId&&p.type===type&&p.value===value);
            if(existing){
                existing.votes+=1;
            }else{
                state.push({
                    showId,
                    type,
                    value,
                    votes:1,
                });
            }
        },
    },
});
export const {vote}=pollsSlice.actions;
export default pollsSlice.reducer;