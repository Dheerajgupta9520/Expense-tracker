import React, { useState } from 'react'
import { FaRegEye , FaRegEyeSlash} from 'react-icons/fa6';

const Input = ({value, onchange, type, placeholder, label}) => {
    const [showPassword, setShowPassword] = useState(false);

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    };
  return (
    <div>
        <label className='text-[13px] text-slate-800'>{label}</label>

        <div className='input-box'>
            <input type={type== 'password' ? showPassword ? 'text' : 'password' : type}
             onChange={(e)=> onchange(e)}
             value={value} 
             placeholder={placeholder}
             className=' w-full bg-transparent outline-none' />
             {type === 'password' && (
                <>
                {showPassword ? (
                    <FaRegEyeSlash
                    className='text-slate-600 cursor-pointer'
                    size={22} 
                    onClick={toggleShowPassword}/>
                ) : (
                    <FaRegEye 
                    className=' text-slate-600 cursor-pointer' 
                    size={22}
                    onClick={toggleShowPassword}/>
                )}
                </>
             )}
        </div>
    </div>
  )
}

export default Input