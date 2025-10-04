import { Edit, Hash, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import Markdown from 'react-markdown'
import { useAuth } from '@clerk/clerk-react'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const BlogTitles = () => {
  const blogCategories = [
    'Technology',
    'Health & Wellness',
    'Travel',
    'Finance',
    'Food & Recipes',
    'Education',
    'Lifestyle',
    'Business',
    'Entertainment',
    'Personal Development'
  ]

  const [selectedCategory, setSelectedCategory] = useState(blogCategories[0])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')
  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const prompt = `Generate a blog title for the keyword ${input} in the category ${selectedCategory}.`

      const { data } = await axios.post('/api/ai/generate-blog-title', { prompt }, {
        headers: {
          Authorization: `Bearer ${await getToken()}`
        }
      })
      if (data.success) {
        setContent(data.content)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  // 🧹 Clean up Markdown by removing empty list items
  const cleanedContent = content
    .split('\n')
    .filter(line => !/^-\s*$/.test(line)) // remove empty "- " lines
    .join('\n')

  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-6 text-gray-900 bg-gradient-to-tr from-teal-50 to-teal-100'>
      {/* Left Column */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-lg p-6 bg-white rounded-2xl border border-teal-300 shadow-md transition-shadow duration-300 ease-in-out hover:shadow-lg'
      >
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 h-6 text-teal-600 animate-pulse' />
          <h1 className='text-xl font-semibold text-teal-800'>AI Title Generation</h1>
        </div>

        <label htmlFor='topic' className='mt-6 block text-sm font-medium text-teal-700'>
          Blog Topic
        </label>
        <input
          id='topic'
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type='text'
          placeholder='The rise of AI in everyday life...'
          required
          className='w-full p-3 mt-2 text-sm rounded-md border border-teal-300 outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition duration-300'
        />

        <p className='mt-6 text-sm font-medium text-teal-700'>Select Blog Category</p>
        <div className='mt-3 flex gap-3 flex-wrap max-w-[90%]'>
          {blogCategories.map((category, index) => (
            <span
              key={index}
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer px-5 py-2 rounded-full text-xs font-medium border transition-colors duration-300 ease-in-out select-none ${selectedCategory === category
                ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                : 'text-teal-700 border-teal-200 hover:bg-teal-100 hover:text-teal-600'
                }`}
            >
              {category}
            </span>
          ))}
        </div>

        <button
          disabled={loading}
          type='submit'
          className='w-full mt-8 text-white bg-gradient-to-r from-teal-600 to-teal-400 py-3 rounded-xl font-semibold flex justify-center items-center gap-2 shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer'
        >
          {loading ? (
            <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
          ) : (
            <Hash className='w-5 h-5' />
          )}
          Generate Blog Titles
        </button>
      </form>

      {/* Right Column */}
      <div className='w-full max-w-lg p-6 bg-white rounded-2xl border border-teal-300 shadow-md flex flex-col min-h-[24rem] max-h-[600px] transition-shadow duration-300 ease-in-out hover:shadow-lg'>
        <div className='flex items-center gap-3 mb-4'>
          <Edit className='w-5 h-5 text-teal-900' />
          <h1 className='text-xl font-semibold text-teal-800'>Generated Blog Titles</h1>
        </div>

        {!content ? (
          <div className='flex-1 flex flex-col justify-center items-center text-center text-teal-700 gap-5 px-3 select-none'>
            <Hash className='w-10 h-10 animate-pulse' />
            <p className='text-sm'>
              Enter a topic and select a category, then click on{' '}
              <span className='font-semibold text-teal-600'>Generate Blog Titles</span> to get started
            </p>
          </div>
        ) : (
          <div className="mt-3 h-full max-h-[550px] overflow-y-auto text-sm text-slate-800">
            <div className="prose prose-slate reset-tw max-w-none">
              <Markdown>{cleanedContent}</Markdown>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BlogTitles
