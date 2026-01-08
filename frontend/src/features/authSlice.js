import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const loginUser = createAsyncThunk('auth/login', async (credentials) => {
    const response = await api.post('/login', credentials);
    return response.data; // Expecting { success: true, data: { token: '...' } }
});

const authSlice = createSlice({
    name: 'auth',
    initialState: { token: localStorage.getItem('token') || null, status: 'idle' },
    reducers: {
        logout: (state) => {
            localStorage.removeItem('token');
            state.token = null;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(loginUser.fulfilled, (state, action) => {
            state.token = action.payload.data.token;
            localStorage.setItem('token', action.payload.data.token);
            state.status = 'succeeded';
        });
    }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;