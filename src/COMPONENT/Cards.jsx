import { FaGraduationCap, FaMedal } from 'react-icons/fa'
import { motion } from 'framer-motion'
import {FiTrendingUp } from 'react-icons/fi'
import {Button} from '@mui/material'
import './Cards.css'

const Cards = () => {
  return (
    <div className='cards'>

      <h1>COURSES WE OFFER</h1>
      <p>Choose a path that empowers your future in the digital economy.</p>

      <div className="card-container">

      <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            whileHover={{scale:1.05}}
          >
        <div className="card-box">
          <FaGraduationCap size={30} className='ic' />
          <h2>1 Month Course</h2>
          <ul>
            <li>Copy Writing</li>
            <li>Video Editing</li>
            <li>Ghost Writing</li>
            <li>Fashion Desiging</li>
            <li>Graphic Designing</li>
            <li>SEO Writing</li>
            <li>Communication Management</li>
            <li>Digital Marketing</li>
          </ul>
          <Button>Learn More</Button>
        </div>
        </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            whileHover={{scale:1.05}}
          >
          <div className="card-box" >
          <FaMedal size={30} className='ic' />
          <h2>3 Month Course</h2>
          <ul>
            <li>Data Analytics</li>
            <li>UI/UX Design</li>
            <li>Product/Project Management</li>
          </ul>
            <Button>Learn More</Button>

        </div>
        </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5 }}
            whileHover={{scale:1.05}}

          >
          <div className="card-box" >
          <FiTrendingUp size={30} className='ic'/>
          <h2>6 Month Course</h2>
          <ul>
            <li>Full Stack</li>
            <li>Ai Progranimg</li>
            <li>Cyber Security</li>
          </ul>
            <Button>Learn More</Button>
        </div>
        </motion.div>

      </div>
        
    </div>
  )
}

export default Cards