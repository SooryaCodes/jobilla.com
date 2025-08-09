'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Zap, Download, Shield, Code, Briefcase, Users, Sparkles, Rocket, Brain, Target } from 'lucide-react';
import FileUploader from '@/components/upload/FileUploader';
import { getAllRoles } from '@/lib/mappingDictionary';

export default function Home() {
  const [showUploader, setShowUploader] = useState(false);
  const roles = getAllRoles();

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI-Powered Transformation',
      description: 'Advanced AI transforms your resume while preserving all factual information and achievements',
      gradient: 'from-purple to-violet',
      delay: 0
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: 'Professional Templates',
      description: '5 expertly crafted professional styles tailored for different tech career paths',
      gradient: 'from-orange to-amber',
      delay: 0.1
    },
    {
      icon: <Download className="w-8 h-8" />,
      title: 'Multi-Format Support',
      description: 'Upload PDF or DOCX files with intelligent text extraction and formatting',
      gradient: 'from-cyan to-sky',
      delay: 0.2
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Privacy First',
      description: 'Your data is processed securely and automatically deleted after 24 hours',
      gradient: 'from-emerald to-success',
      delay: 0.3
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Results',
      description: 'Get your transformed resume and portfolio website in under 2 minutes',
      gradient: 'from-yellow to-warning',
      delay: 0.4
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Career Focused',
      description: 'Optimized for tech roles with industry-specific terminology and best practices',
      gradient: 'from-pink to-rose',
      delay: 0.5
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Full-Stack Developer',
      company: 'Google',
      text: 'This tool helped me land 3 interviews in one week. The AI transformation was spot-on and professional.',
      rating: 5,
      gradient: 'from-purple to-pink',
      delay: 0
    },
    {
      name: 'Michael Rodriguez', 
      role: 'Data Scientist',
      company: 'Meta',
      text: 'Perfect for showcasing technical skills in a compelling way. Loved the data science transformation.',
      rating: 5,
      gradient: 'from-cyan to-blue',
      delay: 0.1
    },
    {
      name: 'Priya Patel',
      role: 'DevOps Engineer',
      company: 'Netflix',
      text: 'The infrastructure architect style perfectly captured my expertise. Got my dream job offer!',
      rating: 5,
      gradient: 'from-emerald to-teal',
      delay: 0.2
    }
  ];

  const stats = [
    { number: '10K+', label: 'Resumes Enhanced', gradient: 'from-purple to-violet', icon: '📄' },
    { number: '95%', label: 'Success Rate', gradient: 'from-orange to-amber', icon: '🎯' },
    { number: '5', label: 'Pro Templates', gradient: 'from-pink to-rose', icon: '🎨' },
    { number: '<2min', label: 'Processing Time', gradient: 'from-cyan to-sky', icon: '⚡' }
  ];

  if (showUploader) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <button
              onClick={() => setShowUploader(false)}
              className="brutal-button mb-6 bg-gray-200 text-black border-gray-400 hover:bg-gray-300"
            >
              ← Back to Home
            </button>
            <motion.h1 
              className="text-6xl font-black mb-4 animate-gradient bg-clip-text text-transparent"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              Transform Your Resume
            </motion.h1>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
              Upload your resume and let AI enhance it with professional, career-focused improvements
            </p>
          </motion.div>

          {/* File Uploader */}
          <FileUploader
            onUploadComplete={(data) => {
              console.log('Upload complete:', data);
              // TODO: Navigate to preview/editor page
            }}
            onError={(error) => {
              console.error('Upload error:', error);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-32 h-32 bg-purple-solid rounded-full opacity-10"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
              x: [0, 50, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute top-40 right-20 w-24 h-24 bg-orange-solid rounded-lg opacity-15"
            animate={{ 
              rotate: [0, -90, 0],
              scale: [1, 1.3, 1],
              y: [0, -30, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-40 left-1/4 w-20 h-20 bg-cyan-solid rounded-full opacity-20"
            animate={{ 
              x: [0, 100, 0],
              rotate: [0, 360, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-16 h-16 bg-pink-solid rounded-lg opacity-10"
            animate={{ 
              y: [0, -40, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Hero Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
              className="mb-8"
            >
              <div className="w-32 h-32 bg-gradient-to-br from-purple to-pink mx-auto flex items-center justify-center font-black text-4xl text-white rounded-xl shadow-brutal-lg border-4 border-black relative overflow-hidden">
                <Rocket className="w-16 h-16" />
                <motion.div
                  className="absolute -top-2 -right-2 text-3xl"
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  ✨
                </motion.div>
              </div>
            </motion.div>

            {/* Hero Title */}
            <motion.h1 
              className="text-6xl md:text-8xl font-black mb-8 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="block">TRANSFORM YOUR</span>
              <span className="block animate-gradient bg-clip-text text-transparent">
                TECH RESUME
              </span>
              <span className="block text-gray-800">WITH AI MAGIC</span>
            </motion.h1>

            {/* Hero Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto text-gray-700 leading-relaxed"
            >
              Upload your resume and watch AI transform it into a professional masterpiece that gets you hired at top tech companies 🚀
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            >
              <motion.button
                onClick={() => setShowUploader(true)}
                className="brutal-button primary text-2xl px-12 py-6 animate-pulse-glow"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                START TRANSFORMATION <Sparkles className="ml-3 w-6 h-6" />
              </motion.button>

              <motion.button
                className="brutal-button bg-white text-black border-black hover:bg-gray-100 text-lg px-8 py-4"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                WATCH DEMO 🎬
              </motion.button>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className={`stats-card bg-gradient-to-br ${stat.gradient} text-white`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-black mb-1">{stat.number}</div>
                  <div className="text-sm font-medium opacity-90">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Role Showcase */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-5xl md:text-6xl font-black mb-6 animate-gradient bg-clip-text text-transparent"
              whileInView={{ scale: [0.9, 1] }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              CHOOSE YOUR STYLE
            </motion.h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Professional transformations tailored for your specific tech career path
            </p>
          </motion.div>

          <div className="dashboard-grid">
            {roles.map((role, index) => (
              <motion.div
                key={role.key}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                className="dashboard-card hover:scale-105 cursor-pointer group overflow-hidden"
                whileHover={{ y: -8 }}
                style={{ borderColor: role.color }}
              >
                {/* Gradient Top Bar */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1 z-10"
                  style={{ backgroundColor: role.color }}
                />
                
                <div className="text-center relative z-10">
                  <motion.div 
                    className="w-24 h-24 mx-auto mb-6 flex items-center justify-center text-white font-black text-3xl rounded-2xl shadow-lg border-3 border-black"
                    style={{ backgroundColor: role.color }}
                    whileHover={{ rotate: [0, 10, -10, 0], scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {role.title.split(' ')[0][0]}{role.title.split(' ')[1] ? role.title.split(' ')[1][0] : ''}
                  </motion.div>
                  
                  <h3 className="font-black text-xl mb-4 leading-tight" style={{ color: role.color }}>
                    {role.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {role.description}
                  </p>
                </div>

                {/* Hover Effect Background */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                  style={{ backgroundColor: role.color }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-5xl md:text-6xl font-black mb-6"
              whileInView={{ scale: [0.9, 1] }}
              viewport={{ once: true }}
            >
              <span className="animate-gradient bg-clip-text text-transparent">POWERFUL FEATURES</span>
            </motion.h2>
            <div className="w-32 h-2 bg-gradient-to-r from-purple to-pink mx-auto rounded-full"></div>
          </motion.div>

          <div className="dashboard-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: feature.delay, type: "spring", stiffness: 100 }}
                className={`dashboard-card hover:scale-105 transition-all duration-300 bg-gradient-to-br ${feature.gradient} text-white overflow-hidden`}
                whileHover={{ y: -6 }}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 rounded-lg bg-white"></div>
                </div>
                
                <div className="relative z-10">
                  <motion.div 
                    className="w-16 h-16 mb-6 flex items-center justify-center bg-white bg-opacity-20 backdrop-blur-sm rounded-xl"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  <h3 className="text-xl font-black mb-4">
                    {feature.title}
                  </h3>
                  
                  <p className="text-white text-opacity-90 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-5xl md:text-6xl font-black mb-6 text-white"
              whileInView={{ scale: [0.9, 1] }}
              viewport={{ once: true }}
            >
              SUCCESS STORIES
            </motion.h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              Real professionals, real results, real career advancement
            </p>
          </motion.div>

          <div className="dashboard-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: testimonial.delay, type: "spring", stiffness: 100 }}
                className={`dashboard-card bg-gradient-to-br ${testimonial.gradient} text-white hover:scale-105 overflow-hidden`}
                whileHover={{ y: -6, rotateY: 5 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Background Decoration */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-white transform translate-x-10 -translate-y-10"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 rounded-lg bg-white transform -translate-x-8 translate-y-8 rotate-45"></div>
                </div>
                
                <div className="text-center relative z-10">
                  <motion.div 
                    className="w-20 h-20 bg-white bg-opacity-20 backdrop-blur-sm text-white flex items-center justify-center font-black text-2xl mb-6 mx-auto rounded-2xl"
                    whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 0.3 }}
                  >
                    {testimonial.name[0]}
                  </motion.div>
                  
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 * i }}
                      >
                        <Star className="w-5 h-5 text-yellow-300 fill-current" />
                      </motion.div>
                    ))}
                  </div>
                  
                  <p className="text-white text-opacity-90 mb-6 italic leading-relaxed text-lg">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="font-black text-xl text-white">{testimonial.name}</div>
                  <div className="text-white text-opacity-80 font-semibold">{testimonial.role}</div>
                  <div className="text-white text-opacity-60 text-sm">{testimonial.company}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-yellow to-orange relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple to-pink opacity-20"
            animate={{ 
              background: [
                'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))',
                'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(16,185,129,0.2))',
                'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))'
              ]
            }}
            transition={{ duration: 5, repeat: Infinity }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-black mb-8 text-black"
              whileInView={{ scale: [0.9, 1.05, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              READY TO GET HIRED?
            </motion.h2>
            
            <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed text-black">
              Join thousands of tech professionals who've transformed their careers with AI-powered resume enhancement
            </p>

            <motion.button
              onClick={() => setShowUploader(true)}
              className="brutal-button primary text-3xl px-16 py-8 mb-8 animate-pulse-glow"
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
            >
              START FREE TRANSFORMATION <Rocket className="ml-4 w-8 h-8" />
            </motion.button>

            <div className="text-lg font-semibold text-black">
              No signup required • Results in 2 minutes • 100% secure
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-black text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <motion.h3 
                className="font-black text-3xl mb-4 animate-gradient bg-clip-text text-transparent"
                whileInView={{ scale: [0.9, 1] }}
                viewport={{ once: true }}
              >
                Resume AI
              </motion.h3>
              <p className="text-gray-400 leading-relaxed">
                Transforming careers with AI-powered resume enhancement since 2024.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Features</h4>
              <ul className="text-gray-400 space-y-3">
                <li className="hover:text-white transition-colors">AI Resume Enhancement</li>
                <li className="hover:text-white transition-colors">5 Professional Templates</li>
                <li className="hover:text-white transition-colors">Portfolio Generation</li>
                <li className="hover:text-white transition-colors">Career Optimization</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Support</h4>
              <ul className="text-gray-400 space-y-3">
                <li className="hover:text-white transition-colors">How It Works</li>
                <li className="hover:text-white transition-colors">FAQ</li>
                <li className="hover:text-white transition-colors">Contact Support</li>
                <li className="hover:text-white transition-colors">Privacy Policy</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Connect</h4>
              <ul className="text-gray-400 space-y-3">
                <li className="hover:text-white transition-colors">LinkedIn</li>
                <li className="hover:text-white transition-colors">Twitter</li>
                <li className="hover:text-white transition-colors">GitHub</li>
                <li className="hover:text-white transition-colors">Blog</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Resume AI • All rights reserved • Built for tech professionals with ❤️
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}