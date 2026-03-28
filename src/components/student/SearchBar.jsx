import React from 'react'
import { useState } from 'react'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const SearchBar =({data}) =>{

  const navigate = useNavigate()
  const [input , setInput] = useState(data ? data : '')

  const onSearchHandler = (e)=>{
    e.preventDefault()
    navigate('/course-list/' + input)
  }


  return (
     <form onSubmit={onSearchHandler} className="max-w-xl w-full md:h-12 h-10 flex items-center bg-white border border-gray-500/20 rounded mx-auto">
      
      <img
        src={assets.search_icon}
        alt="search_icon"
        className="md:w-auto w-3 px-3"
      />

      <input onChange={e => setInput(e.target.value)} value={input}
        type="text"
        placeholder="Search for courses"
        className="w-full h-full outline-none text-gray-500/80"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white md:px-5 px-3 md:py-3 py-2 rounded"
      >
        Search
      </button>

    </form>
   

  )
}

export default SearchBar
