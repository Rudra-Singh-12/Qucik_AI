import { Image } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const GenerateImages = () => {
  const imageStyles = [
    'Realistic',
    'Ghibli Style',
    'Anime Style',
    'Cartoon Style',
    'Fantasy style',
    'Realistic style',
    '3D Style',
    'Portrait Style'
  ]

  const [selectedStyle, setSelectedStyle] = useState(imageStyles[0])
  const [input, setInput] = useState('')
  const [publish, setPublish] = useState(false)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')
  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const prompt = `Generate image of ${input} in the style ${selectedStyle}`
      const { data } = await axios.post('/api/ai/generate-image', { prompt, publish }, {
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

  return (
  <div className='h-full overflow-y-auto p-8 bg-gradient-to-tr from-purple-50 via-purple-100 to-purple-200'>

    {/* Horizontal Layout Container */}
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">

      {/* Input Form (Left Side) */}
      <form
        onSubmit={onSubmitHandler}
        className='flex-1 p-6 bg-white rounded-3xl border border-purple-300 shadow-xl transition-transform hover:scale-105 duration-300 ease-in-out'
      >
        {/* Header */}
        <div className='flex items-center gap-4 mb-6'>
          <Image className='w-8 h-8 text-purple-600 animate-bounce' />
          <h2 className='text-2xl font-semibold text-purple-900'>AI Image Generator</h2>
        </div>

        {/* Description */}
        <label className='block text-sm font-medium text-purple-700 mb-2' htmlFor='prompt'>
          Describe your image
        </label>
        <textarea
          id='prompt'
          rows={4}
          placeholder='Describe what you want to see in the image...'
          className='w-full p-3 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-300 resize-none'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          required
        />

        {/* Style Options */}
        <p className='mt-6 mb-2 text-sm font-medium text-purple-700'>Select Image Style</p>
        <div className='flex flex-wrap gap-3'>
          {imageStyles.map((style) => (
            <button
              key={style}
              type='button'
              onClick={() => setSelectedStyle(style)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors duration-300 
                ${selectedStyle === style
                  ? 'bg-purple-600 text-white border-purple-600 shadow-lg'
                  : 'border-purple-300 text-purple-700 hover:bg-purple-100 hover:text-purple-600'
                }`}
            >
              {style}
            </button>
          ))}
        </div>

        {/* Publish Toggle */}
        <div className='flex items-center justify-between mt-6'>
          <span className='text-sm font-medium text-purple-700'>Publish to Community</span>
          <button
            type='button'
            aria-pressed={publish}
            onClick={() => setPublish(!publish)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 ${publish ? 'bg-purple-600' : 'bg-gray-300'
              }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition-transform duration-300 ease-in-out ${publish ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
          </button>
        </div>

        {/* Generate Button */}
        <button
          disabled={loading}
          type='submit'
          className='mt-8 w-full flex items-center justify-center gap-3 px-5 py-3 bg-gradient-to-r from-purple-600 to-purple-400 text-white text-semibold rounded-xl shadow-md hover:shadow-xl transform transition duration-300 hover:scale-105'
        >
          {
            loading
              ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
              : <Image className='w-5 h-5' />
          }
          Generate Image
        </button>
      </form>

      {/* Output Image Section (Right Side) */}
      <div className='flex-1 p-6 bg-white rounded-3xl border border-purple-300 shadow-xl min-h-[400px] flex items-center justify-center'>
        {
          !content ? (
            <div className='flex flex-col items-center text-purple-900'>
              <Image className='w-12 h-12 mb-4 animate-bounce' />
              <p className='text-center text-sm'>Enter a description and click "Generate Image" to see results here</p>
            </div>
          ) : (
            <img src={content} alt='Generated' className='max-w-full max-h-[400px] object-contain rounded-lg' />
          )
        }
      </div>

    </div>
  </div>
)

}

export default GenerateImages
