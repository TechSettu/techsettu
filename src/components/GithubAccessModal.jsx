"use client"

import { useState, useEffect } from "react"
import { X, Github, Send, User, Phone, Mail, MessageSquare, CheckCircle2 } from "lucide-react"

const GithubAccessModal = ({ isOpen, onClose, githubUrl, projectName }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    purpose: "Code Review",
    otherPurpose: "",
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const validate = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required"
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone Number is required"
    } else if (!/^\d+$/.test(formData.phoneNumber.replace(/\s/g, ""))) {
      newErrors.phoneNumber = "Phone Number must be numeric"
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format"
    }
    if (formData.purpose === "Other" && !formData.otherPurpose.trim()) {
      newErrors.otherPurpose = "Please specify your purpose"
    }
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    setErrors({})

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log("Form Submitted:", { ...formData, githubUrl, projectName })
      setIsSuccess(true)
      setTimeout(() => {
        setIsSuccess(false)
        onClose()
        setFormData({
          fullName: "",
          phoneNumber: "",
          email: "",
          purpose: "Code Review",
          otherPurpose: "",
        })
      }, 3000)
    } catch (error) {
      console.error("Submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-card/90 backdrop-blur-xl rounded-2xl shadow-3d-heavy border border-border/20 overflow-hidden transform transition-all duration-300 animate-in fade-in zoom-in slide-in-from-bottom-4">
        
        {/* Success State */}
        {isSuccess ? (
          <div className="p-12 text-center space-y-6">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
              <CheckCircle2 className="w-10 h-10 text-green-500 animate-bounce" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Request Sent!</h2>
            <p className="text-muted-foreground">
              Thank you for your interest in <span className="text-nav-item-hover font-semibold">{projectName}</span>. 
              We'll review your request and get back to you shortly.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="relative p-6 border-b border-border/20 bg-gradient-to-r from-primary/10 via-nav-item-hover/10 to-accent/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-button rounded-lg text-primary-foreground">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Request GitHub Access</h2>
                    <p className="text-xs text-muted-foreground">Portfolio Project: {projectName}</p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* GitHub URL (Read-only) */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center space-x-2">
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository URL</span>
                </label>
                <input
                  type="text"
                  value={githubUrl}
                  readOnly
                  className="w-full px-4 py-2.5 bg-secondary/30 border border-border/20 rounded-lg text-sm text-muted-foreground cursor-not-allowed focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center space-x-2">
                    <User className="w-3.5 h-3.5" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-2.5 bg-background/50 border ${errors.fullName ? 'border-red-500/50' : 'border-border/20'} rounded-lg text-sm text-foreground focus:outline-none focus:border-nav-item-hover/50 focus:ring-1 focus:ring-nav-item-hover/20 transition-all duration-300`}
                  />
                  {errors.fullName && <p className="text-[10px] text-red-500 mt-1">{errors.fullName}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center space-x-2">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Phone Number *</span>
                  </label>
                  <input
                    type="text"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="e.g. +1234567890"
                    className={`w-full px-4 py-2.5 bg-background/50 border ${errors.phoneNumber ? 'border-red-500/50' : 'border-border/20'} rounded-lg text-sm text-foreground focus:outline-none focus:border-nav-item-hover/50 focus:ring-1 focus:ring-nav-item-hover/20 transition-all duration-300`}
                  />
                  {errors.phoneNumber && <p className="text-[10px] text-red-500 mt-1">{errors.phoneNumber}</p>}
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Address *</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className={`w-full px-4 py-2.5 bg-background/50 border ${errors.email ? 'border-red-500/50' : 'border-border/20'} rounded-lg text-sm text-foreground focus:outline-none focus:border-nav-item-hover/50 focus:ring-1 focus:ring-nav-item-hover/20 transition-all duration-300`}
                />
                {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
              </div>

              {/* Purpose Dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center space-x-2">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Why do you need the GitHub repository access? *</span>
                </label>
                <select
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-background/50 border border-border/20 rounded-lg text-sm text-foreground focus:outline-none focus:border-nav-item-hover/50 focus:ring-1 focus:ring-nav-item-hover/20 transition-all duration-300 appearance-none cursor-pointer"
                >
                  <option value="Code Review">Code Review</option>
                  <option value="Learning / Study Purpose">Learning / Study Purpose</option>
                  <option value="Client Evaluation">Client Evaluation</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Other Purpose Textarea */}
              {formData.purpose === "Other" && (
                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
                  <textarea
                    name="otherPurpose"
                    value={formData.otherPurpose}
                    onChange={handleChange}
                    placeholder="Please specify your reason for access..."
                    rows="3"
                    className={`w-full px-4 py-2.5 bg-background/50 border ${errors.otherPurpose ? 'border-red-500/50' : 'border-border/20'} rounded-lg text-sm text-foreground focus:outline-none focus:border-nav-item-hover/50 focus:ring-1 focus:ring-nav-item-hover/20 transition-all duration-300 resize-none`}
                  />
                  {errors.otherPurpose && <p className="text-[10px] text-red-500 mt-1">{errors.otherPurpose}</p>}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-4 flex items-center justify-center space-x-2 py-3 bg-gradient-button rounded-lg font-bold text-primary-foreground shadow-3d-medium hover:shadow-glow transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed group"
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  <>
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    <span>Send Request</span>
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default GithubAccessModal
