import { User } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function Header() {
    const [dropdown, setDropdown] = React.useState(false)
    const navigate = useNavigate();
    function logout () {
        navigate('/')
    }
  return (
    <div className=' flex items-center justify-between p-6 bg-emerald-900'>
        <h1 className='text-2xl text-white'>ShowRoom</h1>
        <div className='relative flex gap-4 items-center border border-white text-white rounded-lg p-2 cursor-pointer hover:shadow-lg duration-500 hover:shadow-white transi'>
            <div>
                <User />
            </div>
            <div onClick={()=>setDropdown(!dropdown)}>
                User Name
            </div>
            {
            dropdown &&
            <div className='w-[200px] absolute top-12 right-0 bg-white text-black flex flex-col gap-2 border rounded-2xl p-4 justify-center'>
                <p>Profile</p>
                <p onClick={logout}>Logout</p>
            </div>
        }
        </div>
        
    </div>
  )
}

export default Header