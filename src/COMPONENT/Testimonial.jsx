import testimonialvideo from '../assets/IMAGE/testimonial-vid.mp4'
import { FaFire } from 'react-icons/fa'
import { Button } from '@mui/material'
import {IoMegaphoneOutline} from 'react-icons/io5'
import './Testimonial.css'

const Testimonial = () => {
  return (
    <div className='testimonial'>

      <h1>STUDENT'S TESTIMONIAL</h1>
      <div className="test-box">
        <div className="test-video">
          <video src={testimonialvideo}></video>
        </div>
        <h2>Mind Blowing Testimonial <FaFire size={25} color='orange'/></h2>
      </div>

      

      <div className="green-box">

        <h1> <IoMegaphoneOutline size={27} color='tomato' />   Announcements</h1>
       
        <div className='big-button'>
         <h3> <span> !!</span>   12th Batch Registration </h3>
            <p>if 2026 sounds like a year you want to start earning in $ then <br />
              click below. We would help you land a job FAST!
            </p>
          <Button>WhatsApp</Button>
        </div>

      </div>

    </div>
  )
}

export default Testimonial