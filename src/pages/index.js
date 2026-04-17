
import { useGetUsersQuery } from '@/redux/apis/userApi'
import { selectMode, setMode } from '@/redux/slices/themeSlice'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Home = () => {
  const { data } = useGetUsersQuery()
  const dispatch = useDispatch()
  const theme = useSelector(selectMode)
  return (
    <div
      className={`${theme === 'dark' ? 'bg-black' : 'bg-white'} ${theme === 'dark' ? 'text-white' : 'text-black'} w-full min-h-screen`}
    >
      <p>Home</p>
      <button className='cursor-pointer bg-cyan-700 py-1 px-5 rounded-sm active:bg-cyan-900' onClick={() => dispatch(setMode(theme === 'dark' ? 'light' : 'dark'))}>
        {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
    </div>
  )
}

export default Home