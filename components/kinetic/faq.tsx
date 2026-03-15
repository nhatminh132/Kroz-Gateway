"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const faqs = [
  {
    question: "How does key rotation work?",
    answer: "When a Groq API key hits its rate limit, Kroz Gateway automatically switches to the next available key in your pool — zero interruption to your app.",
  },
  {
    question: "What is BYOK?",
    answer: "BYOK (Bring Your Own Key) means you supply your own Groq API keys. Kroz Gateway manages rotation, rate limiting, and monitoring for you — you control the cost.",
  },
  {
    question: "Can I use this with any app or framework?",
    answer: "Yes. Kroz Gateway is fully OpenAI-compatible. Any app that supports OpenAI API format works out of the box — just change the base URL and add your token.",
  },
  {
    question: "Is the Free tier really free?",
    answer: "Yes, forever. 100 requests per day, no credit card required. Upgrade anytime when you need more.",
  },
  {
    question: "How do I get my access token?",
    answer: "Create an account, go to your dashboard, and click Generate Token. Your token is ready in seconds.",
  },
  {
    question: "What happens when I hit the daily limit?",
    answer: "The API returns a 429 error with a clear message. Your limit resets at midnight UTC every day.",
  },
  {
    question: "How is my Groq API key stored (BYOK)?",
    answer: "Your keys are encrypted before being stored. They are never exposed in plaintext — only decrypted server-side when making requests.",
  },
  {
    question: "What is the Self-Host plan?",
    answer: "A one-time $0.99 payment gives you full access to the Kroz Gateway source code plus all future updates. Deploy on your own infrastructure with no restrictions.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 md:py-32 border-b-2 border-border">
      <div className="max-w-[95vw] mx-auto px-4 md:px-8">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-4">
          FAQ
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl mb-12 md:mb-20 max-w-2xl">
          Got questions? We&apos;ve got answers.
        </p>
        
        <div className="space-y-0 border-t-2 border-border">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b-2 border-border">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full py-6 md:py-8 flex items-start justify-between gap-8 text-left transition-colors duration-300 hover:text-accent group"
                aria-expanded={openIndex === index}
              >
                <span className="text-xl md:text-2xl lg:text-3xl font-bold uppercase tracking-tighter leading-tight">
                  {faq.question}
                </span>
                <span 
                  className="text-3xl md:text-4xl font-bold shrink-0 transition-transform duration-300"
                  style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl pb-6 md:pb-8 max-w-4xl leading-tight">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
