import { FileText, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'
import Markdown from 'react-markdown'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const ReviewResume = () => {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')
  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    if (!file) {
      return toast.error("Please upload a resume file")
    }

    try {
      setLoading(true)
      setContent('')

      const formData = new FormData()
      formData.append('resume', file)

      const { data } = await axios.post('/api/ai/resume-review', formData, {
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
    <div className="p-8 bg-gradient-to-tr from-green-50 via-green-100 to-green-200 min-h-screen flex justify-center items-start gap-10 flex-wrap">

      <form
        onSubmit={onSubmitHandler}
        className="flex-shrink-0 w-full max-w-xl p-8 bg-white rounded-3xl border border-green-300 shadow-lg transition-transform duration-300 ease-in-out hover:scale-[1.02]"
      >
        <div className="flex items-center gap-4 mb-6">
          <Sparkles className="w-7 h-7 text-green-600 animate-pulse" />
          <h1 className="text-2xl font-extrabold text-green-900">Resume Review</h1>
        </div>

        <label htmlFor="resume-upload" className="block text-sm font-semibold text-green-700 mb-3">
          Upload Your Resume (PDF, DOCX)
        </label>
        <input
          id="resume-upload"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full p-3 rounded-lg border border-green-300 bg-green-50 text-sm font-medium text-green-900
                     focus:outline-none focus:ring-4 focus:ring-green-500 focus:border-transparent transition duration-300 cursor-pointer"
          required
        />
        <p className="mt-2 text-xs text-green-600 font-semibold">
          Supported formats: PDF, DOC, DOCX.
        </p>

        <button
          disabled={loading || !file}
          type="submit"
          className="mt-10 w-full px-6 py-3 rounded-xl bg-gradient-to-r from-green-600 to-green-400
                     text-white text-lg font-bold shadow-lg hover:brightness-110 transition duration-300 flex justify-center items-center gap-3 cursor-pointer disabled:opacity-60"
        >
          {
            loading
              ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
              : <FileText className="w-6 h-6" />
          }
          Review Resume
        </button>
      </form>

      {/* Review Result Preview */}
      <div
        className="flex-shrink-0 w-full max-w-xl p-8 bg-white rounded-3xl border border-green-300 shadow-lg flex flex-col min-h-[320px] max-h-[600px] transition-shadow duration-300 ease-in-out hover:shadow-2xl"
      >
        <div className="flex items-center gap-4 mb-6">
          <FileText className="w-6 h-6 text-green-900" />
          <h2 className="text-xl font-semibold text-green-900">Review Summary</h2>
        </div>

        {!content ? (
          <div className="flex-1 flex flex-col justify-center items-center gap-6 px-4 text-center text-green-700 font-medium">
            <FileText className="w-12 h-12 text-green-500 animate-pulse" />
            <p className="text-sm">
              Upload your resume and click <span className="font-semibold text-green-600">Review Resume</span> to get feedback here.
            </p>
          </div>
        ) : (
          <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-700'>
            <div className='reset-tw prose prose-green max-w-none'>
              <Markdown>
                {content}
              </Markdown>
            </div>
          </div>

        )}
      </div>
    </div>
  )
}

export default ReviewResume
