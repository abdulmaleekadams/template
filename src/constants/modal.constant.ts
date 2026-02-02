export const ModalConstant = {
  // Add your modal types here
  // example:
  // createItemModal: 'createItemModal',
  // deleteConfirmModal: 'deleteConfirmModal',
} as const;

export type ModalType = (typeof ModalConstant)[keyof typeof ModalConstant] | null;
