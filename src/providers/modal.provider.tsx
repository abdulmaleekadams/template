import { Dialog, DialogContent } from '@/components/ui/dialog';
// import { ModalConstant } from '@/constants/modal.constant';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { modal } from '@/store/slices/modal.slice';

// Import your modal components here and uncomment ModalConstant import
// import { ExampleModal } from '@/components/modal';

function ModalProvider() {
  const dispatch = useAppDispatch();

  const {
    modalOptions: { open, modalType, disableCloseOnBlur },
  } = useAppSelector((state) => state.modal);

  const renderModalContent = () => {
    switch (modalType) {
      // Add your modal cases here
      // case ModalConstant.exampleModal:
      //   return <ExampleModal />;

      default:
        return null;
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!disableCloseOnBlur && !isOpen) {
          dispatch(modal.mutation.close());
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="p-0 max-h-[calc(100vh-4rem)] max-w-7xl! w-auto! rounded-md overflow-y-auto"
      >
        {renderModalContent()}
      </DialogContent>
    </Dialog>
  );
}

export { ModalProvider };
