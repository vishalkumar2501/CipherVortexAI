import { Download, MessageSquare } from 'lucide-react'
import React from 'react'
import { useSelector } from 'react-redux'
import { showToast } from './Toast'

function Nav() {
  const { selectedConversation } = useSelector((state) => state.conversation)
  const { messages } = useSelector((state) => state.message)

  const handleExportChat = () => {
    if (!messages || messages.length === 0) {
      showToast("No messages to export yet!", "info")
      return
    }

    const title = selectedConversation?.title || "CipherVortex_Conversation"
    let markdown = `# ${title}\n\n`
    markdown += `*Exported from CipherVortexAI on ${new Date().toLocaleString()}*\n\n---\n\n`

    messages.forEach((msg) => {
      const isUser = msg?.role === "user"
      const author = isUser ? "🧑 User" : "⚡ CipherVortex AI"
      markdown += `### ${author}\n\n${msg?.content || ""}\n\n`
      if (msg?.images && msg.images.length > 0) {
        markdown += `*Attached Images:*\n`
        msg.images.forEach((img, i) => {
          markdown += `![Attachment ${i + 1}](${img})\n`
        })
        markdown += `\n`
      }
      markdown += `---\n\n`
    })

    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]/gi, "_")}.md`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    showToast("Chat exported as Markdown (.md)!", "success")
  }

  return (
    <>
      {selectedConversation && (
        <div className='h-14 flex items-center justify-between px-5 border-b border-violet-500/[0.12] bg-[#09090f] shrink-0'>
          <div className='flex items-center gap-2.5 min-w-0'>
            <div className='flex items-center justify-center w-7 h-7 rounded-lg bg-violet-500/10 border border-violet-500/20 shrink-0'>
              <MessageSquare size={13} className="text-violet-400" />
            </div>
            <div className='text-[14px] font-semibold text-slate-100 tracking-tight truncate max-w-[280px] sm:max-w-[450px]'>
              {selectedConversation?.title || "New Chat"}
            </div>
            <div className='hidden sm:flex text-[10px] font-medium text-violet-300 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full shrink-0'>
              {messages?.length || 0} Messages
            </div>
          </div>

          <div className='flex items-center gap-2'>
            <button
              onClick={handleExportChat}
              title='Export conversation as Markdown'
              className='flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-violet-200 bg-white/[0.04] hover:bg-violet-500/15 border border-violet-500/15 transition-all duration-150 cursor-pointer'
            >
              <Download size={13} />
              <span className='hidden sm:inline'>Export Chat</span>
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Nav
