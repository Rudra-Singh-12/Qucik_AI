import { Eraser, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const RemoveBackground = () => {
  const [input, setInput] = useState(null)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')
  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append('image', input)
      const { data } = await axios.post('/api/ai/remove-image-background', formData, {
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
    <div
      className={`p-8 bg-gradient-to-tr from-[#FF8C69] via-[#FFC3AB] to-[#FFF1E6] min-h-screen flex justify-center items-start gap-10 flex-wrap `}
    >
      {/* Left Column (Form) */}
      <form
        onSubmit={onSubmitHandler}
        className="flex-shrink-0 w-full max-w-xl p-8 bg-white rounded-3xl border border-[#FFBC9A] shadow-lg transition-transform duration-300 ease-in-out hover:scale-[1.02]"
      >
        <div className="flex items-center gap-4 mb-6">
          <Sparkles className="w-7 h-7 text-[#FF4938] animate-pulse" />
          <h1 className="text-2xl font-extrabold text-[#CC3F22]">Background Removal</h1>
        </div>

        <label htmlFor="image-upload" className="block text-sm font-semibold text-[#C24A3F] mb-3">
          Upload Image
        </label>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={(e) => setInput(e.target.files[0])}
          className="w-full p-3 rounded-lg border border-[#FFBC9A] bg-[#FFF5EE] text-sm font-medium text-[#9E392A]
                     focus:outline-none focus:ring-4 focus:ring-[#FF7F50] focus:border-transparent transition duration-300 cursor-pointer"
          required
        />
        <p className="mt-2 text-xs text-[#C96A58] font-semibold">
          Supported formats: JPG, PNG, GIF, and more.
        </p>

        <button
          disabled={loading}
          type="submit"
          className="mt-10 w-full px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF4938] to-[#FF7F50]
                     text-white text-lg font-bold shadow-lg hover:brightness-110 transition duration-300 flex justify-center items-center gap-3 cursor-pointer"
        >
          {
            loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> : <Eraser className="w-6 h-6" />
          }

          Remove Background
        </button>
      </form>

      {/* Right Column (Preview) */}
      <div
        className="flex-shrink-0 w-full max-w-xl p-8 bg-white rounded-3xl border border-[#FFBC9A] shadow-lg flex flex-col items-center min-h-[320px] transition-shadow duration-300 ease-in-out hover:shadow-2xl"
      >
        <div className="flex items-center gap-4 mb-6">
          <Eraser className="w-6 h-6 text-[#CC3F22]" />
          <h2 className="text-xl font-semibold text-[#CC3F22]">Processed Image Preview</h2>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center gap-6 px-4 text-center">
          {!content ? (
            <>
              <Eraser className="w-12 h-12 text-[#FF7F50] animate-pulse" />
              <p className="text-sm text-[#9E392A] font-semibold">
                Upload an image and click{' '}
                <span className="text-[#FF4938] font-bold">Remove Background</span> to see the result here.
              </p>
            </>
          ) : (
            <img src={content} alt="image" className='mt-3 w-full h-full' />
          )}
        </div>
      </div>
    </div>
  )
}

export default RemoveBackground
