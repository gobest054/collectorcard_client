
import { registerSchema } from '../utils/validators'
import { useEffect } from 'react';
import {useForm} from "react-hook-form"
import {yupResolver} from "@hookform/resolvers/yup"
import {authApi } from "../api/authApi"
import {toast} from "react-toastify"
import { useNavigate } from 'react-router-dom';
function Register({resetForm}) {
    const navigate = useNavigate()

    const {handleSubmit, register, formState, reset}= useForm({
        resolver: yupResolver(registerSchema),
        mode: "onBlur"

    })

    const {isSubmitting , errors} = formState;

    useEffect(()=>{
        reset()
    },[resetForm])

const hdlToLogin = (e)=>{
    e.preventDefault(); 
    navigate("/auth/login")
  }


    const onSubmit = async data =>{
        try {
			await new Promise(resolve => setTimeout(resolve, 1000))
			const resp = await authApi.post('/register', data)
			// console.log(resp)
			toast.success(resp.data.message)
			reset()
            navigate("/auth/login")
		} catch (err) {
			const errMsg = err.response?.data?.error || err.message
			toast.error(errMsg, {
				position: "top-left",
			})
		}
    }

  return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">register</h2>
        
        <form onSubmit={handleSubmit(onSubmit)}>
            <fieldset disabled={isSubmitting}>
                <div className="mb-4">
                    <label htmlFor="username" className="block text-gray-600 mb-1">username</label>
                    <input
                    type="text"
                    id="username"
                    className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 input input-bordered "
                    placeholder="username"
                    {...register('username')}
                    />

                </div>
                    {errors.username && <p className='text-sm text-error -mt-4'>{errors.username?.message}</p>}

                <div className="mb-4">
                    <label htmlFor="email" className="block text-gray-600 mb-1">email</label>
                    <input
                    type="email"
                    id="email"
                    className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="you@email.com"
                    {...register('email')}
                    />

                </div>
                    {errors.email && <p className='text-sm text-error -mt-4'>{errors.email?.message}</p>}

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
                    {errors.password && <p className='text-sm text-error -mt-4'>{errors.password?.message}</p>}

                <div className="mb-6">
                    <label htmlFor="confirmPassword" className="block text-gray-600 mb-1">confirmPassword</label>
                    <input
                    type="password"
                    id="confirmPassword"
                    className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="••••••••"
                    {...register('confirmPassword')}
                    />
                </div>
                    {errors.confirmPassword && <p className='text-sm text-error -mt-4'>{errors.confirmPassword?.message}</p>}

                <button
                    type="submit"
                    className="w-full text-white font-semibold py-2 px-4  rounded"
                    style={{backgroundColor: "#a47fd5"}}
                >
                    register
                </button>
            </fieldset>
        </form>

        <button
            type="submit"
            className="w-full text-white font-semibold py-2 px-4 mt-5 rounded "
            style={{backgroundColor: "#281640"}} onClick={hdlToLogin}
          >
            login
          </button>
      </div>
    </div>
  )
}

export default Register