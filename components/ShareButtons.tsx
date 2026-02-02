"use client"

import {
  FacebookShareButton,
  TwitterShareButton,
  LinkedinShareButton,
  FacebookIcon,
  TwitterIcon,
  LinkedinIcon,
} from 'react-share'
import { Share2, Link as LinkIcon } from 'lucide-react'
import toast from 'react-hot-toast'

interface ShareButtonsProps {
  url: string
  title: string
  description?: string
}

export default function ShareButtons({ url, title, description }: ShareButtonsProps) {
  const fullUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}${url}`
    : url

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl)
      toast.success('Đã sao chép liên kết')
    } catch {
      toast.error('Không thể sao chép liên kết')
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-gray-500 mr-2">Chia sẻ:</span>
      
      <FacebookShareButton url={fullUrl} quote={title}>
        <FacebookIcon size={32} round />
      </FacebookShareButton>

      <TwitterShareButton url={fullUrl} title={title}>
        <TwitterIcon size={32} round />
      </TwitterShareButton>

      <LinkedinShareButton url={fullUrl} title={title} summary={description}>
        <LinkedinIcon size={32} round />
      </LinkedinShareButton>

      <button
        onClick={handleCopyLink}
        className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        title="Sao chép liên kết"
      >
        <LinkIcon className="w-4 h-4" />
      </button>
    </div>
  )
}
