import React, { createContext, useContext } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "../../lib/utils";

// 创建Context来共享mouseX
const MouseXContext = createContext(0);

export const Dock = ({ className, children, ...props }) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <MouseXContext.Provider value={mouseX}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        {...props}
        className={cn(
          "mx-auto flex h-[58px] items-center gap-4 rounded-2xl px-4",
          "bg-transparent border-none shadow-none backdrop-blur-none",
          className
        )}
      >
        {children}
      </motion.div>
    </MouseXContext.Provider>
  );
};

export const DockIcon = ({ size = 40, children, className, ...props }) => {
  const mouseX = useContext(MouseXContext);
  const ref = React.useRef(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  // 添加轻微的垂直移动，但很小
  const ySync = useTransform(distance, [-150, 0, 150], [0, -4, 0]);
  const y = useSpring(ySync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.div
      ref={ref}
      style={{ width, y }}
      className={cn("flex aspect-square cursor-pointer items-center justify-center rounded-full", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}; 