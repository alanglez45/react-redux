import type { CounterState } from '../../reducers/counterReducer';


// Estado global de toda la aplicación
export interface RootState {
    counter: CounterState;
    // Aquí agregarás otros estados cuando tengas más reducers:
    // user: UserState;
    // todos: TodoState;
}