import React from 'react'
import { Button } from '@mui/material'
import { motion } from 'framer-motion'
import heroimage from '../assets/IMAGE/Screenshot (23).png'
import './Hero.css'

const Hero = () => {
  return (
    <div className='hero-body'>
        <div className="hero-intro">

          <motion.h1
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: -50, opacity: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
          >
            HGSC² Digital Skill Academy LTD.
          </motion.h1>

          <ul>
            <li>4x Award-Winning Academy</li>
            <li>Over 2,000 Certified Students from 18 Countries</li>
            <li>Affordable, High-Quality Training in Digital, Tech, and Personal Development Skills</li>
            <li>Access to Job Referrals and Career Opportunities</li>
          </ul>

          <Button>Enroll Now</Button> <Button>Learn More</Button>

          <div className="hero-box">
            <div className='box'><span>200+</span> <br /> Student</div>
            <div className='box'><span>18</span> <br /> Countries</div>
            <div className='box'><span>4X</span> <br /> Award</div>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroimage} alt="" />
        </div>
    </div>
  )
}

export default Hero