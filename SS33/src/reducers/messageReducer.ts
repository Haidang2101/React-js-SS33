type Action = { type: "SET_MESSAGE"; payload: string };

const initialState = "";

export default function messageReducer(state = initialState, action: Action) {
  switch (action.type) {
    case "SET_MESSAGE":
      return action.payload;
    default:
      return state;
  }
}
