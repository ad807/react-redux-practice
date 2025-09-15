import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orderNumber: '',
  email: '',
  orderStatus: null,
  loading: false,
  error: null,
  showOrderDetails: false,
  orderDetails: null,
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setOrderNumber: (state, action) => {
      state.orderNumber = action.payload;
    },
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setOrderStatus: (state, action) => {
      state.orderStatus = action.payload;
    },
    setShowOrderDetails: (state, action) => {
      state.showOrderDetails = action.payload;
    },
    setOrderDetails: (state, action) => {
      state.orderDetails = action.payload;
    },
    clearOrder: (state) => {
      state.orderNumber = '';
      state.email = '';
      state.orderStatus = null;
      state.error = null;
      state.showOrderDetails = false;
      state.orderDetails = null;
    },
  },
});

export const {
  setOrderNumber,
  setEmail,
  setLoading,
  setError,
  setOrderStatus,
  setShowOrderDetails,
  setOrderDetails,
  clearOrder,
} = orderSlice.actions;

export default orderSlice.reducer;
