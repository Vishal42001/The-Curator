import React from "react";
import { motion } from "framer-motion";

const Marquee = ({ items, direction = "left", speed = 20 }) => {
    return (
        <div className="flex h-12 overflow-hidden bg-white/5 border-y border-white/5 backdrop-blur-sm">
            <motion.div
                initial={{ x: direction === "left" ? 0 : "-50%" }}
                animate={{ x: direction === "left" ? "-50%" : 0 }}
                transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
                className="flex whitespace-nowrap items-center min-w-full"
            >
                {[...items, ...items].map((item, index) => (
                    <span
                        key={index}
                        className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 mx-10"
                    >
                        {item}
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

export default Marquee;
