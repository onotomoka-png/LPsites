"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import svgPaths from '../../imports/svg-yjp8mwuooc';

interface FAQItemProps {
  question: React.ReactNode;
  answer: React.ReactNode;
  defaultOpen?: boolean;
}

export function FAQItem({ question, answer, defaultOpen = false }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col items-center relative rounded-[24px] shrink-0 w-full" data-name="FAQ">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left cursor-pointer bg-transparent border-0 p-0"
      >
        <div className="content-stretch flex gap-[16px] items-center justify-between p-[24px] relative w-full">
          <div className="basis-0 content-stretch flex gap-[16px] grow items-center leading-[0] min-h-px min-w-px relative shrink-0">
            {question}
          </div>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="h-[52px] relative shrink-0 w-[20px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 52">
                <g>
                  <rect fill="white" height="52" width="20" />
                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.path
                        key="minus"
                        d="M18.5 24.5C19.3284 24.5 20 25.1716 20 26C20 26.8284 19.3284 27.5 18.5 27.5H1.5C0.671573 27.5 0 26.8284 0 26C0 25.1716 0.671573 24.5 1.5 24.5H18.5Z"
                        fill="#111111"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    ) : (
                      <motion.path
                        key="plus"
                        d={svgPaths.p38add000}
                        fill="#111111"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </AnimatePresence>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden w-full"
          >
            <div className="content-stretch flex gap-[8px] items-start pb-[24px] pt-0 px-[24px] relative w-full">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}