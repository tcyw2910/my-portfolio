"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
    children: ReactNode;
    direction?: "up" | "left" | "right";
    delay?: number;
    className?: string;
};

export default function Reveal({ 
    children, 
    direction = "up", 
    delay = 0, 
    className, 
}: RevealProps) {
    const offset = {
        up: { x: 0, y: 24},
        left: { x: -24, y: 0},
        right: { x: 24, y: 0},
    }[direction]
    
    return (
        <motion.div
            initial={{ opacity: 0, ...offset}}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true , amount: 0.2 }}
            transition={{ 
                duration: 0.6, 
                delay,
                ease: "easeOut",
             }} 
            className={className}
        >
            {children}
        </motion.div>    
    )
}