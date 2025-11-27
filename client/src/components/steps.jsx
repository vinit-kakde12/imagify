import React from 'react'
import {motion} from 'framer-motion'
import { stepsData } from '../assets/assets'

const Steps = () => {
  return (
    <motion.div className='flex flex-col justify-center items-center  my-32 '
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration:1}}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once:true}}
    >
        <h1 className='text-3xl sm:text-4xl fomnt-semibold mb-2'>How it works</h1>
        <p className='text-lg text-gray-600 mb-8'>Transform words into stunning images</p>
        <div className='space-y-4 w-full max-w-3xl ext-sm '>{stepsData.map((item, index)=>(
            <div key={index} className='flex item-center gap-4 p-5 px-8 bg-white/20 shadow-md border cursor-pointer hover:scale-[1.02] transition-all duration-300 rounded-lg'> <img src={item.icon} alt="" />
                <div>
                    <h2 className='text-xl font-medium'>{item.title}</h2>
                    <p className='txext-gray-500'>{item.description}</p>
                </div>
            </div>
        ))}</div>
    </motion.div>
  )
}

export default Steps