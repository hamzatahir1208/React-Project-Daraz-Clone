import { MODAL_MODES } from "../../constants";
import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    isLoginModalOpen: false,
    modalMode: MODAL_MODES.LOGIN,
  },
  reducers: {
    openAuthModal: (state, action) => {
      state.isLoginModalOpen = true;
      state.modalMode = action.payload?.mode || MODAL_MODES.LOGIN;
    },
    closeAuthModal: (state) => {
      state.isLoginModalOpen = false;
    },
  },
});

export const { openAuthModal, closeAuthModal } = uiSlice.actions;
export default uiSlice.reducer;