import { Edit, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'
import Markdown from 'react-markdown'

axios.defaults.baseURL=import.meta.env.VITE_BASE_URL

const WriteArticle = () => {
  const articleLength = [
    { length: 800, text: 'Short (500-800 words)' },
    { length: 1200, text: 'Medium (800-1200 words)' },
    { length: 1600, text: 'Long (1200+ words)' }
  ]

  const [selectedLength, setSelectedLength] = useState(articleLength[0])
  const [input, setInput] = useState('')
  const[loading,setLoading]=useState(false)
  const[content,setContent]=useState('')
  const {getToken}=useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const prompt=`Write an article about ${input} in ${selectedLength.text}` 

      const {data}=await axios.post('/api/ai/generate-article',{prompt,length:selectedLength.length},{
        headers:{Authorization:`Bearer ${await getToken()}`}
      })
      if(data.success){
        setContent(data.content)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-6 text-slate-800 bg-gray-50'>
      {/* Left Col */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-lg p-6 bg-white rounded-xl border border-gray-300 shadow-lg transition-shadow duration-300 ease-in-out hover:shadow-xl'
      >
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 h-6 text-[#4A7AFF] animate-pulse' />
          <h1 className='text-xl font-semibold text-gray-900'>Article Configuration</h1>
        </div>

        <label htmlFor="topic" className='mt-6 block text-sm font-medium text-gray-700'>
          Article Topic
        </label>
        <input
          id="topic"
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type='text'
          className='w-full p-3 mt-2 text-sm rounded-md border border-gray-300 outline-none
                    focus:ring-2 focus:ring-[#4A7AFF] focus:border-transparent
                    transition duration-300'
          placeholder='The future of artificial intelligence is...'
          required
        />

        <p className='mt-6 text-sm font-medium text-gray-700'>Article Length</p>
        <div className='mt-3 flex gap-3 flex-wrap max-w-[90%]'>
          {articleLength.map((item, index) => (
            <span
              key={index}
              onClick={() => setSelectedLength(item)}
              className={`cursor-pointer px-5 py-2 rounded-full text-xs font-medium
              border transition-colors duration-300 ease-in-out select-none
              ${selectedLength.text === item.text
                  ? 'bg-[#4A7AFF] text-white border-[#4A7AFF] shadow-lg'
                  : 'text-gray-600 border-gray-300 hover:bg-[#e0e7ff] hover:text-[#4A7AFF]'
                }`}
            >
              {item.text}
            </span>
          ))}
        </div>

        <button
          disabled={loading}
          type='submit'
          className='w-full mt-8 text-white bg-gradient-to-r from-[#226BFF] to-[#65ADFF] py-3 rounded-lg font-semibold 
                     flex justify-center items-center gap-2 shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer'
        >
          {
            loading? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
            :
          <Edit className='w-5 h-5' />
          }
          Generate Article
        </button>
      </form>

      {/* Right Col */}
      <div
        className='w-full max-w-lg p-6 bg-white rounded-xl border border-gray-300 shadow-lg flex flex-col 
                   min-h-[24rem] max-h-[600px] transition-shadow duration-300 ease-in-out hover:shadow-xl'
      >
        <div className='flex items-center gap-3 mb-4'>
          <Edit className='w-5 h-5 text-[#4A7AFF]' />
          <h1 className='text-xl font-semibold text-gray-900'>Generated Article</h1>
        </div>

          {!content?(

            <div className='flex-1 flex flex-col justify-center items-center text-center text-gray-600 gap-5 px-3 select-none'>
          <Edit className='w-10 h-10 animate-pulse' />
          <p className='text-sm'>
            Enter a topic and click on <span className='font-semibold text-[#4A7AFF]'>Generate Article</span> to get started
          </p>
        </div>

          ):(
            <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-600'>
              <div className='reset.tw'><Markdown>{content}</Markdown></div>
              </div>
          )}
        
      </div>
    </div>
  )
}

export default WriteArticle
