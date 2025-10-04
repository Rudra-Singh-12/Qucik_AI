import { useAuth, useUser } from '@clerk/clerk-react'
import React, { useEffect, useState } from 'react'

import { Heart } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

axios.defaults.baseURL=import.meta.env.VITE_BASE_URL


const Community = () => {
  const [creations, setCreations] = useState([])
  const [likedCreations, setLikedCreations] = useState(new Set())
  const [loading,setLoading]=useState(true)


  const { user } = useUser()
  const {getToken}=useAuth()

  const fetchCreations = async () => {
    try {
      const {data}=await axios.get('/api/user/get-publish-creations',{
        headers:{
          Authorization:`Bearer ${await getToken()}`
        }
      })
      if(data.success){
        setCreations(data.creations)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    
    setLoading(false)
    
    
  }

  const imageLikeToggle= async (id)=>{
    try {
      const {data}=await axios.get('/api/user/toggle-like-creations',{id},{
        headers:{
          Authorization:`Bearer ${await getToken()}`
        }
      })
      if(data.success){
        toast.success(data.message)
        await fetchCreations()
      }else{
        toast.error(data.messsge)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (user) {
      fetchCreations()
    }
  }, [user])

  const toggleLike = (index) => {
    setLikedCreations((prev) => {
      const updated = new Set(prev)
      if (updated.has(index)) {
        updated.delete(index)
      } else {
        updated.add(index)
      }
      return updated
    })
  }

  return !loading?(
    <div className="flex-1 h-full flex flex-col gap-6 p-6 bg-gray-50">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Community-Creations</h2>
      <div className="bg-white h-full w-full rounded-xl overflow-y-auto p-4 shadow-inner">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {creations.map((creation, index) => {
            const isLiked = likedCreations.has(index)
            const baseLikes = creation.likes.length
            const likesCount = isLiked ? baseLikes + 1 : baseLikes

            return (
              <div key={index} className="relative rounded-lg overflow-hidden shadow-lg cursor-pointer group">
                <img
                  src={creation.content}
                  alt="creation"
                  className="w-full h-64 object-cover transition duration-300 group-hover:scale-105 group-hover:blur-sm"
                />
                <div className="absolute inset-0 flex justify-center items-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="bg-white bg-opacity-80 px-3 py-2 rounded-lg text-gray-800 text-center text-sm font-semibold max-w-full break-words">
                    {creation.prompt}
                  </p>
                </div>
                <div
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleLike(index)
                  }}
                  className={`absolute bottom-3 left-3 flex items-center gap-2 rounded-full px-3 py-1 text-gray-700 text-sm font-semibold shadow-md select-none hover:bg-opacity-90 cursor-pointer
    ${isLiked ? 'bg-red-100' : 'bg-transparent'}
  `}
                >
                  <Heart
                  onClick={()=> imageLikeToggle(creation.id)}
                    className={`w-5 h-5 transition-colors duration-300 ${isLiked ? 'text-red-700' : 'text-red-400'
                      }`}
                  />
                  <span>{likesCount}</span>
                </div>

              </div>
            )
          })}
        </div>
      </div>
    </div>
  ):(
    <div className='flex justify-center items-center h-full'>
      <span className='w-10 h-10 rounded-full border-3 border-primary border-t-transparent animate-spin'></span>
    </div>
  )
}

export default Community
