import type { Action, State } from "../types";

export function galleryReducer(state: State, action: Action): State {
  switch (action.type) {
    case "TOGGLE_FORM":
      return {
        ...state,
        imageUploadFormVisible: !state.imageUploadFormVisible,
        inputs: state.imageUploadFormVisible
          ? { title: null, file: null, path: null }
          : state.inputs,
      };

    case "ADD_ITEM":
      return {
        ...state,
        items: [action.payload, ...state.items],
        imageUploadFormVisible: false,
        inputs: {
          title: null,
          file: null,
          path: null,
        },
      };

    case "UPDATE_INPUTS":
      return {
        ...state,
        inputs: {
          ...state.inputs,
          ...action.payload,
        },
      };

    case "RESET_INPUTS":
      return {
        ...state,
        inputs: {
          title: null,
          file: null,
          path: null,
        },
      };

    case "SET_ITEMS":
      return {
        ...state,
        items: action.payload,
      };

    case "DELETE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case "SET_SEARCH_QUERY":
      return {
        ...state,
        searchQuery: action.payload,
      };

    default:
      return state;
  }
}
