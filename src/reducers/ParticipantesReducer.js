export const initialState = {
  participantes: [],
  loading: false,
  error: null,
}

export function participantesReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null }
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, participantes: action.payload }
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload }
    case 'ADD_PARTICIPANTE':
      return { ...state, participantes: [...state.participantes, action.payload] }
    default:
      return state
  }
}
