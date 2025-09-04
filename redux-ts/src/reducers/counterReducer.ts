export interface CounterState {
    count: number;
}

type CounterActionTypes =
    | { type: 'INCREMENT' }
    | { type: 'DECREMENT' }
    | { type: 'INCREMENT_BY'; payload: number }
    | { type: 'RESET' };



const initialState: CounterState = {
    count: 0
};

const counterReducer = (state = initialState, action: CounterActionTypes) => {
    switch (action.type) {
        case 'INCREMENT':
            return {
                ...state,
                count: state.count + 1
            };

        case 'INCREMENT_BY':
            return {
                ...state,
                count: state.count + action.payload
            };

        case 'DECREMENT':
            return {
                ...state,
                count: state.count - 1
            };

        case 'RESET':
            return initialState;

        default:
            return state;
    }
};

export default counterReducer;