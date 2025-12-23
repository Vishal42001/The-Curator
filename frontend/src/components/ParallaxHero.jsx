import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ParallaxHero = ({ children }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    return (
        <div ref={ref} className="relative">
            <motion.div style={{ y, opacity }}>
                {children}
            </motion.div>
        </div>
    );
};

export default ParallaxHero;
