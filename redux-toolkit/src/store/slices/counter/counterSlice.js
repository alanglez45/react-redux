import { createSlice } from '@reduxjs/toolkit'

const initialState = { count: 0 };

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: state => {
            state.count += 1 // directly modifying state is safe with Redux Toolkit
        },
        decrement: state => {
            state.count -= 1
        },
        incrementByAmount: (state, action) => {
            state.count += action.payload
        },
        reset: (state) => {
            state.count = initialState.count;
        },
    }
})

// export the actions to dispatch them later
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions

// export the reducer to add it to the store
export default counterSlice.reducer


