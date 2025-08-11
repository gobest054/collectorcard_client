import React, {useState } from 'react'
import useUserStore from '../stores/userStore'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { loginSchema } from '../utils/validators'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'


function Login() {
    const navigate = useNavigate()
    const [resetForm, setResetForm] = useState(false)
    const login = useUserStore(state => state.login)

    const {handleSubmit, register, formState:{ errors, isSubmitting},reset}= useForm({
        resolver:yupResolver(loginSchema)
    })
    
    
    const hdlLogin = async data => {
		try {
			await new Promise(resolve => setTimeout(resolve, 1000))
			const resp = await login(data)
			toast.success(resp.data.message)
      navigate("/")
			localStorage.setItem('user',JSON.stringify( resp.data.user))
		} catch (err) {
			const errMsg = err.response?.data?.error || err.message
			toast(errMsg)
		}
	}

  const hdlToRegister = (e)=>{
    e.preventDefault(); 
    navigate("/auth/register")
  }


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">login</h2>
        
        <form onSubmit={handleSubmit(hdlLogin)}>

        <fieldset disabled={isSubmitting}>

          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-600 mb-1">email</label>
            <input
              type="email"
              id="email"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="your@email.com"
              {...register('email')}
            />
          </div>
            {errors.email?.message && <p className='text-sm text-error'>{errors.email.message}</p>}

            
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-600 mb-1">password</label>
            <input
              type="password"
              id="password"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              {...register('password')}
            />
          </div>
            {errors.password?.message && <p className='text-sm text-error'>{errors.password.message}</p>}
            
            
            {!isSubmitting && <button className="w-full text-white font-semibold py-2 px-4 rounded "
            style={{backgroundColor: "#281640"}}>Login</button>}
            {isSubmitting && <button
            type="submit"
            className="w-full text-white font-semibold py-2 px-4 rounded "
            style={{backgroundColor: "#281640"}}>login<span className="loading loading-bars loading-md"></span></button>}
				
        </fieldset>

        </form>

        <button
            
            className="w-full text-white font-semibold py-2 px-4 mt-5 rounded"
            style={{backgroundColor: "#a47fd5" }} 
            onClick={hdlToRegister}

          >
            register
          </button>
      </div>
    </div>
  )
}

export default Login