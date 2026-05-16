import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { NeonButton } from "./NeonButton";

export function ContinueButton({ label, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
      style={{
        display: "flex",
        justifyContent: "flex-end",
        marginBottom: 16,
      }}
    >
      <NeonButton onClick={onClick}>
        {label}
        <ArrowRight size={16} />
      </NeonButton>
    </motion.div>
  );
}
