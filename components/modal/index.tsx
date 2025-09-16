import { motion } from "framer-motion";
import Backdrop from "./backdrop";
import { useWindowSize } from "@utils/useWindowSize";
import { ReactNode } from "react";

const flip = {
  hidden: {
    transform: "scale(0) rotateX(-360deg)",
    opacity: 0,
    transition: {
      delay: 0.3,
    },
  },
  visible: {
    transform: " scale(1) rotateX(0deg)",
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
  exit: {
    transform: "scale(0) rotateX(360deg)",
    opacity: 0,
    transition: {
      duration: 0.5,
    },
  },
};

interface ModalProps {
  handleClose: () => void;
  children: ReactNode;
}

const Modal = ({ handleClose, children }: ModalProps) => {
  const size = useWindowSize();
  const isMobile = size.width < 991.98;

  return (
    <Backdrop onClick={handleClose}>
      <motion.div
        onClick={(e) => e.stopPropagation()}
        variants={flip}
        initial="hidden"
        animate={"visible"}
        exit="exit"
        style={{
          width: isMobile ? "90%" : "80%",
          cursor: "grab",
        }}
      >
        {children}
      </motion.div>
    </Backdrop>
  );
};

export default Modal;
