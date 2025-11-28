import React, { useContext } from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import { AppContext } from '../context/appContext.jsx'
import { useNavigate } from 'react-router-dom'

const Generatebtn = () => {
    const {user, setshowLogin}= useContext(AppContext)
  const navigate = useNavigate()
  const onclickHandler = () =>{
    if(user){
      navigate('/result')
    }else{
      setshowLogin(true)
    }
  }
  return (
    <motion.div className='pb-16 text-center'
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration:1}}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once:true}}
    >
        <h1 className='text-2xl md:text-3xl lg:text-4xl mt-4 font-semibold text-neutral-800 py-6 md:py-16'>See the magic. Try now</h1>
        <button className='sm:text-lg text-white bg-black mx-auto mt-8 px-12 py-2.5 flex items-center gap-2 rounded-full hover:scale-105 transition-all duration-500' onClick={onclickHandler}>Generate Images 
            <img src={assets.star_group} alt="" className='h-6' />
        </button>
    </motion.div>
  )
}

export default Generatebtn
