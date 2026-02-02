import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ModalType } from '@/constants/modal.constant';

interface ModalOptions {
  open: boolean;
  modalType: ModalType;
  disableCloseOnBlur: boolean;
  data?: unknown;
}

interface ModalState {
  modalOptions: ModalOptions;
}

const initialState: ModalState = {
  modalOptions: {
    open: false,
    modalType: null,
    disableCloseOnBlur: false,
    data: undefined,
  },
};

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    open: (
      state,
      action: PayloadAction<{
        modalType: ModalType;
        disableCloseOnBlur?: boolean;
        data?: unknown;
      }>
    ) => {
      state.modalOptions = {
        open: true,
        modalType: action.payload.modalType,
        disableCloseOnBlur: action.payload.disableCloseOnBlur ?? false,
        data: action.payload.data,
      };
    },
    close: (state) => {
      state.modalOptions = {
        open: false,
        modalType: null,
        disableCloseOnBlur: false,
        data: undefined,
      };
    },
    updateData: (state, action: PayloadAction<unknown>) => {
      state.modalOptions.data = action.payload;
    },
  },
});

export const modal = {
  reducer: modalSlice.reducer,
  mutation: modalSlice.actions,
};

export default modalSlice.reducer;
