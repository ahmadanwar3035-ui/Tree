import { createSlice } from "@reduxjs/toolkit";
import { comments } from "../../data/comments";


const initialState = {
    data: comments,
    username: 'ALI'
}

export const commentSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {
        setName : (state, action)=>{
            state.username = action.payload
        }
    }
})

export const {setName} = commentSlice.actions