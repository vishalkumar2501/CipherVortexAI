import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from "motion/react"

function LoadingAnimation() {
  const Thinking_Lables = ["Thinking", "Analyzing", "Reasoning", "Generating", "Synthesizing"]
  const [labelIndex, setLabelIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setLabelIndex((prev) => (prev + 1) % Thinking_Lables.length)
    }, 1800)
    return () => clearInterval(interval)
  }, [])

  const label = Thinking_Lables[labelIndex]

  return (
    <div className='flex items-center gap-3.5 max-w-[75%] py-2 px-3 rounded-2xl bg-violet-950/20 border border-violet-500/15 w-fit backdrop-blur-sm shadow-lg shadow-violet-950/20'>
      <div className='relative w-8 h-8 flex items-center justify-center shrink-0'>
        {[0, 0.45, 0.9].map((delay, i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border border-violet-400/35"
            initial={{ scale: 0.35, opacity: 0.6 }}
            animate={{ scale: 1.75, opacity: 0 }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay,
              ease: "easeOut",
            }}
          />
        ))}

        <motion.span
          className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-violet-400 via-fuchsia-400 to-pink-500"
          style={{ boxShadow: "0 0 16px rgba(168,85,247,0.75)" }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className='flex overflow-hidden items-center'>
        <AnimatePresence mode='wait'>
          <motion.div
            key={label}
            className="flex items-center"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {label.split("").map((ch, i) => (
              <motion.span
                key={i}
                className="text-[13px] font-semibold tracking-wide text-violet-200/90"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.08,
                }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.div>
        </AnimatePresence>
        <span className='ml-1 text-[13px] font-semibold text-violet-400 animate-pulse'>...</span>
      </div>
    </div>
  )
}

export default LoadingAnimation
