import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { modal } from "@/store/slices/modal.slice";
import { useAppDispatch } from "@/store/store";
import { XIcon } from "lucide-react";
import type { ReactNode } from "react";

interface ModalContentRendererProps {
  title: string | ReactNode;
  children?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizes = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

function ModalContentRenderer({
  children,
  title,
  size = "md",
}: Readonly<ModalContentRendererProps>) {
  const dispatch = useAppDispatch();

  const handleClose = () => {
    dispatch(modal.mutation.close());
  };

  return (
    <div
      className={cn(
        "bg-white rounded-xl shadow-2xl w-screen max-h-[90vh] flex flex-col",
        sizes[size],
      )}
    >
      <DialogHeader className="relative p-6 border-b">
        {typeof title === "string" ? (
          <DialogTitle className="text-xl font-semibold text-gray-900">
            {title}
          </DialogTitle>
        ) : (
          title
        )}
        <Button
          onClick={handleClose}
          variant="ghost"
          size="icon"
          className="p-1 hover:bg-gray-100 rounded-lg transition-colors absolute top-2 right-2"
        >
          <XIcon className="w-5 h-5 text-gray-500" />
        </Button>
      </DialogHeader>
      <div className="p-6 overflow-y-auto">{children}</div>
    </div>
  );
}

export { ModalContentRenderer };
