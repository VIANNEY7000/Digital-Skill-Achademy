import founder from '../assets/IMAGE/founder.jpg'
import './Founder.css'
import {Button} from '@mui/material'


const Founder = () => {
  return (
    <div className='founder'>

        <h1>MEET OUR FOUNDER</h1>

       <div className="founder-container">
        <div className="image">
            <img src={founder} alt="" />
        </div>

        <div className="about-founder">
            <h3>Benedicta C. Nwokedi</h3>
            <p>
                Benedicta C. Nwokedi is the visionary CEO and Founder of HGSC² Digital Skills Academy LTD, a global platform transforming lives through digital empowerment. Known as “A Lady with a Difference,” she has built something remarkable since 2023 turning a small online community into an international registered academy that has trained and certified close to 2,000 students across 18 countries and impacted over 4,000 lives through free training programs. She also serves as a Senior Phlebotomist in the UK 🇬🇧 , Lead Trainer for Professional Coach Certification at HGSC², and Founder of Ladies with Difference and A Different Visibility Community. She is a 5x published author and a multi-award-winning leader, recognized as Young Personality of the Year (TIBA), Female CEO of the Year (Nigeria) by CEO UK 🇬🇧 , Inspirational Thought Leader (Future Leadership Conference) and many others.
            </p>
            <Button>Connect With The CEO</Button>
        </div>
       </div>
    </div>
  )
}

export default Founder