"use client"

import { useState, useEffect } from "react"
import { ArrowUp } from 'lucide-react'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  // Show button when page is scrolled up to given distance
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }

    // Calculate scroll progress
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
    const scrolled = (winScroll / height) * 100
    setScrollProgress(scrolled)
  }

  // Set the scroll event listener
  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility)
    return () => {
      window.removeEventListener("scroll", toggleVisibility)
    }
  }, [])

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-4 bg-gradient-to-br from-primary via-purple-600 to-pink-500 rounded-full text-white shadow-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 active:scale-105 group border border-white/20 backdrop-blur-sm"
          aria-label="Scroll to top"
        >
          {/* Animated border effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-purple-600 to-pink-500 opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
          
          {/* Main content */}
          <div className="relative bg-gray-900 rounded-full p-2">
            <ArrowUp className="w-6 h-6 transition-transform duration-300 group-hover:-translate-y-1" />
          </div>

          {/* Progress ring */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="48"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              className="text-white/30"
            />
            <circle
              cx="50"
              cy="50"
              r="48"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="301.6"
              strokeDashoffset={301.6 - (scrollProgress * 301.6) / 100}
              className="text-white transition-all duration-150"
            />
          </svg>

          {/* Hover tooltip */}
          <div className="absolute bottom-full right-0 mb-3 px-3 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-none whitespace-nowrap">
            Scroll to Top
            <div className="absolute top-full right-4 w-2 h-2 bg-gray-900 transform rotate-45" />
          </div>
        </button>
      )}
    </>
  )
}

export default ScrollToTop