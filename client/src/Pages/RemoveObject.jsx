import { Scissors, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const RemoveObject = () => {
  const [file, setFile] = useState(null)
  const [object, setObject] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')
  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    // Validate object input (only one word)
    if (object.trim().split(' ').length > 1) {
      return toast.error('Please enter only one object name')
    }

    if (!file) {
      return toast.error('Please upload an image')
    }

    try {
      setLoading(true)
      setContent('') // Clear previous result

      const formData = new FormData()
      formData.append('image', file)
      formData.append('object', object)

      const { data } = await axios.post('/api/ai/remove-image-object', formData, {
        headers: {
          Authorization: `Bearer ${await getToken()}`,
          'Content-Type': 'multipart/form-data',
        },
      })

      if (data.success) {
        setContent(data.content)
      } else {
        toast.error(data.message || 'Something went wrong')
      }
    } catch (error) {
      toast.error(error.message || 'Server error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8 bg-gradient-to-tr from-indigo-100 via-violet-200 to-purple-300 min-h-screen flex justify-center items-start gap-10 flex-wrap">
      {/* Form */}
      <form
        onSubmit={onSubmitHandler}
        className="flex-shrink-0 w-full max-w-xl p-8 bg-white rounded-3xl border border-violet-400 shadow-lg transition-transform duration-300 ease-in-out hover:scale-[1.02]"
      >
        <div className="flex items-center gap-4 mb-6">
          <Sparkles className="w-7 h-7 text-violet-600 animate-pulse" />
          <h1 className="text-2xl font-extrabold text-violet-900">Object Removal</h1>
        </div>

        {/* Image Upload */}
        <label htmlFor="image-upload" className="block text-sm font-semibold text-violet-700 mb-3">
          Upload Image
        </label>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full p-3 rounded-lg border border-violet-400 bg-indigo-50 text-sm font-medium text-violet-900
                     focus:outline-none focus:ring-4 focus:ring-violet-500 focus:border-transparent transition duration-300 cursor-pointer"
          required
        />
        <p className="mt-2 text-xs text-violet-600 font-semibold">
          Supported formats: JPG, PNG, GIF, and more.
        </p>

        {/* Object Textarea */}
        <label htmlFor="object-description" className="block text-sm font-medium text-violet-700 mt-6 mb-2">
          Describe Object To Remove
        </label>
        <textarea
          id="object-description"
          rows={4}
          placeholder="Describe the object to be removed from the image..."
          className="w-full p-3 rounded-lg border border-violet-300 bg-indigo-50 text-violet-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-colors duration-300 resize-none"
          value={object}
          onChange={(e) => setObject(e.target.value)}
          required
        />

        {/* Submit Button */}
        <button
          disabled={loading || !file || !object}
          type="submit"
          className="mt-10 w-full px-6 py-3 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-600
                     text-white text-lg font-bold shadow-lg hover:brightness-110 transition duration-300 flex justify-center items-center gap-3 cursor-pointer disabled:opacity-60"
        >
          {loading ? (
            <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
          ) : (
            <Scissors className="w-6 h-6" />
          )}
          Remove Object
        </button>
      </form>

      {/* Image Preview */}
      <div className="flex-shrink-0 w-full max-w-xl p-8 bg-white rounded-3xl border border-violet-400 shadow-lg flex flex-col items-center min-h-[320px] transition-shadow duration-300 ease-in-out hover:shadow-2xl">
        <div className="flex items-center gap-4 mb-6">
          <Scissors className="w-6 h-6 text-violet-900" />
          <h2 className="text-xl font-semibold text-violet-900">Processed Image Preview</h2>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center gap-6 px-4 text-center">
          {!content ? (
            <>
              <Scissors className="w-12 h-12 text-indigo-500 animate-pulse" />
              <p className="text-sm text-violet-700 font-semibold">
                Upload an image and describe the object, then click{' '}
                <span className="text-violet-800 font-bold">Remove Object</span> to see the result here.
              </p>
            </>
          ) : (
            <img src={content} alt="Processed" className="mt-3 w-full h-full rounded-lg object-contain" />
          )}
        </div>
      </div>
    </div>
  )
}

export default RemoveObject
