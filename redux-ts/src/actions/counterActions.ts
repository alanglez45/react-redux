export const increment = () => ({
    type: 'INCREMENT',
});

export const incrementBy = (num: number) => ({
    type: 'INCREMENT_BY',
    payload: num,
});

export const decrement = () => ({
    type: 'DECREMENT',
});

export const reset = () => ({
    type: 'RESET',
});