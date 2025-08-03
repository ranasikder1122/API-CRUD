import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fethcPosts = createAsyncThunk('fethcPosts',
    async (data, { rejectWithValue }) => {
    const response = await fetch('https://68871cc8071f195ca97f4d07.mockapi.io/crud', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    try {
        const result = await response.json()
        return result;
    } catch (error) {
        return rejectWithValue(error)
        
    }

});
export const showUsers = createAsyncThunk('showUsers', async ({ rejectWithValue }) => {
    const response = await fetch('https://68871cc8071f195ca97f4d07.mockapi.io/crud');
    try {
        const result = await response.json()
        return result;
        
    } catch (error) {
        rejectWithValue(error)
        
    }
});
export const deleteUsers = createAsyncThunk('deleteUsers', async (id, { rejectWithValue }) => {
    const response = await fetch(`https://68871cc8071f195ca97f4d07.mockapi.io/crud/${id}`,
        {
            method: 'DELETE'
        });
    try {
        const result = await response.json()
        return result;

    } catch (error) {
        rejectWithValue(error)

    }
});
export const updateUser = createAsyncThunk('updateUser', async (data, { rejectWithValue }) => {
    const response = await fetch(`https://68871cc8071f195ca97f4d07.mockapi.io/crud/${data.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    try {
        const result = await response.json()
        return result;
    } catch (error) {
        return rejectWithValue(error)

    }

});

export const userDetailsSlice =createSlice({
    name:'userDetails',
    initialState:{
        users:[],
        loading:false,
        error: null,
        searchData:[],
    },
    reducers: {
        searchUser: (state, action) => {
            state.searchData = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fethcPosts.pending, (state) => {
                state.loading = true;
            })
            .addCase(fethcPosts.fulfilled, (state, action) => {
                state.loading = false;
                state.users.push(action.payload);
            })
            .addCase(fethcPosts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(showUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(showUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(showUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(deleteUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(deleteUsers.fulfilled, (state, action) => {
                state.loading = false;
                const { id } = action.payload;
                if (id) {
                    state.users = state.users.filter((element) => element.id !== id);
                }
            })
            .addCase(deleteUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(updateUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(updateUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users = state.users.map((element) => element.id === action.payload.id ?
                    action.payload : element);
            })
            .addCase(updateUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    },

        
})
export default userDetailsSlice.reducer;
export const { searchUser } = userDetailsSlice.actions;