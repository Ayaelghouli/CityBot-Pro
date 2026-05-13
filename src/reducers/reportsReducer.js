export const initialReportsState = {
  reports: [],
  isLoading: false,
  success: false
}

export function reportsReducer(state, action) {
  switch (action.type) {
    case 'ADD_REPORT':
      return {
        ...state,
        reports: [action.payload, ...state.reports],
        success: true
      }
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      }
    case 'RESET_SUCCESS':
      return {
        ...state,
        success: false
      }
    default:
      return state
  }
}