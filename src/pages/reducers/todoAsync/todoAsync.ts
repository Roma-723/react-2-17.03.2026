import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'


interface IData {
    id: string;
    name: string,
    age: string,
    email: string,
    img: string,
}


export interface CounterState {
    data: IData[]
    user: IData | null
}

const initialState: CounterState = {
    data: [],
    user: null
}

const API = "https://69b7b859ffbcd0286095ef8b.mockapi.io/app"

export const getUser = createAsyncThunk("TodoAsync/getUser", async () => {
    try {
        const { data } = await axios(API)
        return data
    } catch (error) {
        console.error(error);

    }
})

export const getById = createAsyncThunk(
    "TodoAsync/getById",
    async (id: string) => {
        try {
            const { data } = await axios.get(`${API}/${id}`)
            return data
        } catch (error) {
            console.error(error);

        }
    }
)


export const deleteUser = createAsyncThunk("TodoAsync/deleteUser", async (id: string, { dispatch }) => {
    try {
        await axios.delete(`${API}/${id}`)
        dispatch(getUser())

    } catch (error) {
        console.error(error);

    }
})
export const checkUser = createAsyncThunk("TodoAsync/checkUser", async (user: IData, { dispatch }) => {
    try {
        await axios.put(`${API}/${user.id}`, user)
        dispatch(getUser())
    } catch (error) {
        console.error(error);

    }
})
export const addUser = createAsyncThunk("TodoAsync/addUser", async (user: IData, { dispatch }) => {
    try {
        await axios.post(API, user)
        dispatch(getUser())
    } catch (error) {
        console.error(error);
    }
})

export const editUser = createAsyncThunk("TodoAsync/editUser", async (user: IData, { dispatch }) => {
    try {
        await axios.put(`${API}/${user.id}`, user)
        dispatch(getUser())
    } catch (error) {
        console.error(error);
    }
})
export const searchUser = createAsyncThunk("TodoAsync/searchUser", async (text: string, { dispatch }) => {
    try {
        const { data } = await axios(`${API}?search=${text}`)
        return data
    } catch (error) {
        console.error(error);
    }
})


export const TodoAsync = createSlice({
    name: 'async',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getUser.fulfilled, (state, action) => {
            state.data = action.payload
        }),
            builder.addCase(searchUser.fulfilled, (state, action) => {
                state.data = action.payload
            })
        builder.addCase(getById.fulfilled, (state, action) => {
            state.user = action.payload
        })
    }

})
export const { } = TodoAsync.actions
export default TodoAsync.reducer