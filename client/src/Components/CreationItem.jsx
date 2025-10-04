import React, { useState } from 'react'
import ReactMarkdown from 'react-markdown'

const CreationItem = ({ item }) => {
    const [expanded, setExpanded] = useState(false)

    return (
        <div
            onClick={() => setExpanded(!expanded)}
            className="p-4 max-w-5xl text-sm bg-white border border-gray-200 rounded-lg cursor-pointer hover:shadow-sm transition"
        >
            {/* Header Section */}
            <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                    <h2 className="font-medium text-gray-800">{item?.prompt}</h2>
                    <p className="text-gray-500 text-xs mt-1">
                        {item?.type} — {new Date(item?.created_at).toLocaleDateString()}
                    </p>
                </div>

                <button className="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-4 py-1 rounded-full text-xs font-medium">
                    {item?.type}
                </button>
            </div>

            {/* Expanded Content */}
            {expanded && (
                <div className="mt-4">
                    {item?.type === 'image' ? (
                        <img
                            src={item?.content}
                            alt="Generated"
                            className="w-full max-w-md rounded shadow-sm"
                        />
                    ) : (
                        <div className="prose prose-sm max-w-none text-gray-700">
                            <div className='reset-tw'>
                                <ReactMarkdown>{item?.content}</ReactMarkdown>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default CreationItem
