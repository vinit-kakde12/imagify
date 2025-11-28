import React, {useContext, useEffect, useState} from 'react'
import axios from 'axios'
import { motion } from 'framer-motion';
import { assets } from '../assets/assets'
import { AppContext } from '../context/appContext.jsx';
import { toast } from 'react-toastify';

const Login = () => {
    const [state, setstate] = useState('Login')
    const {setshowLogin, backendUrl, setToken, setUser} = useContext(AppContext);
    const [name, setname] = useState('')
    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')

    const onSubmitHandler= async(e)=>{
        e.preventDefault();

            try {
                if(state === 'Login'){
                    const {data} = await axios.post(backendUrl + '/api/user/login', {email, password})
                    if(data.success){
                        setToken(data.token)
                        setUser(data.user)
                        localStorage.setItem('token',data.token)

                        setshowLogin(false)
                    }
                    else{
                        toast.error(data.message)
                    }
                }
                else{
                     const {data} = await axios.post(backendUrl + '/api/user/register', {name, email, password})
                    if(data.success){
                        setToken(data.token)
                        setUser(data.user)
                        localStorage.setItem('token',data.token)

                        setshowLogin(false)
                    }
                    else{
                        toast.error(data.message)
                    }
                }
            } catch (error) {
                  toast.error(error.message)
                
            }
        
    }


    useEffect(() => {
      document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow='unset'
            }}, [])

  return (
    <div className='fixed top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
        <motion.form onSubmit={onSubmitHandler} className='relative bg-white p-10 rounded-xl text-slate-500'
        initial={{ opacity: 0.2, y: 50 }}
        transition={{ duration:0.3}}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once:true}}>
            <h1 className='text-center text-2xl text-neutral-700 font-medium'>{state}</h1>
            <p className='text-sm'>Welcome back! Please sign in to continue</p>
            {state !== 'Login' && <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
                <img width={30} src={assets.profile_icon} alt="" />
                <input className='outline-none text-sm' type="text" placeholder='Full Name' required onChange={e=>setname(e.target.value)} value={name} />
            </div>}

            <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
                <img  src={assets.email_icon} alt="" />
                <input className='outline-none text-sm' type="email" placeholder='Email id' required onChange={e=>setemail(e.target.value)} value={email} />
            </div>

            <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
                <img src={assets.lock_icon} alt="" />
                <input className='outline-none text-sm' type="password" placeholder='Password' required onChange={e=>setpassword(e.target.value)} value={password} />
            </div>
            
            <p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot password?</p>

            <button className='bg-blue-600 w-full text-white py-2 rounded-full'>{state==='Login' ? 'Login' :'Create account'}</button>

            {state === 'Login' ?<p className='mt-5 text-center'>Don't have an account? <span className='text-blue-600 cursor-pointer' onClick={()=>setstate('Sign Up')}>Sign up</span>
            </p>
            :


            <p className='mt-5 text-center'>Already have an account? <span className='text-blue-600 cursor-pointer' onClick={()=>setstate('Login')}>Login</span>
            </p>}
            <img src={assets.cross_icon} onClick={()=>setshowLogin(false)} className='absolute top-5 right-5 cursor-pointer' alt="" />

        </motion.form>
    </div>
  )
}

export default Login
