// import { useState, useEffect, useRef } from "react";
// import { aiStore } from "../store/aiStore";
// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";

// const AiChatContainer = () => {
//   const [input, setInput] = useState("");
//   const { sendMessage, uploadResume, messages, loading } = aiStore();
//   const bottomRef = useRef();

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, loading]);

//   const handleSendMessage = () => {
//     if (!input.trim()) return;
//     sendMessage(input);
//     setInput("");
//   };

//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) uploadResume(file);
//   };

//   return (
//     <div className="h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] flex items-center justify-center">

//       <div className="w-full max-w-3xl h-[620px] backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-2xl flex flex-col overflow-hidden">

//         {/* Header */}
//         <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
//           <h2 className="font-semibold text-white text-lg tracking-wide">
//             🤖 Resume Analyzer
//           </h2>

//           <label className="cursor-pointer text-xs bg-gradient-to-r from-indigo-700 to-purple-500 text-white px-3 py-1 rounded-lg hover:opacity-90 transition">
//             Upload
//             <input
//               type="file"
//               accept="application/pdf"
//               className="hidden"
//               onChange={handleFileUpload}
//             />
//           </label>
//         </div>

//         {/* Chat */}
//         <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-sm">

//           {messages.length === 0 && (
//             <div className="text-center text-gray-400 mt-16">
//               Upload your resume & start chatting 🚀
//             </div>
//           )}

//           {messages.map((msg, index) => (
//             <div
//               key={index}
//               className={`flex ${
//                 msg.role === "user" ? "justify-end" : "justify-start"
//               }`}
//             >
//               <div
//                 className={`px-4 py-2 rounded-2xl max-w-[75%] shadow-md ${
//                   msg.role === "user"
//                     ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-br-none"
//                     : "bg-white/10 text-gray-200 backdrop-blur-md border border-white/10 rounded-bl-none"
//                 }`}
//               >
//                 {/* Markdown rendering */}
//                 <div className="prose prose-sm max-w-none prose-invert [&>h2]:mt-3 [&>ul]:mb-2">
//                   <ReactMarkdown
//                     remarkPlugins={[remarkGfm]}
//                     components={{
//                       h2: (props) => (
//                         <h2 className="text-sm font-semibold mt-2 mb-1" {...props} />
//                       ),
//                       li: (props) => (
//                         <li className="ml-4 list-disc mb-1" {...props} />
//                       ),
//                       p: (props) => (
//                         <p className="mb-1 leading-relaxed" {...props} />
//                       ),
//                     }}
//                   >
//                     {msg.content}
//                   </ReactMarkdown>
//                 </div>
//               </div>
//             </div>
//           ))}

//           {/* Loader */}
//           {loading && (
//             <div className="flex items-center gap-2 text-gray-400 text-xs">
//               <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
//               <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-150"></span>
//               <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-300"></span>
//               Thinking...
//             </div>
//           )}

//           <div ref={bottomRef} />
//         </div>

//         {/* Input */}
//         <div className="p-3 border-t border-white/10 flex items-center gap-2 bg-white/5">

//           <input
//             type="text"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Ask about your resume..."
//             className="flex-1 bg-transparent border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//             onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
//           />

//           <button
//             onClick={handleSendMessage}
//             disabled={loading}
//             className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full hover:scale-105 transition disabled:opacity-50"
//           >
//             ➤
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default AiChatContainer;







// // import { useState, useEffect, useRef } from "react";
// // import { aiStore } from "../store/aiStore";
// // import ReactMarkdown from "react-markdown";
// // import remarkGfm from "remark-gfm";

// // const AiChatContainer = () => {
// //   const [input, setInput] = useState("");
// //   const { sendMessage, uploadResume, messages, loading } = aiStore();
// //   const bottomRef = useRef();

// //   useEffect(() => {
// //     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
// //   }, [messages, loading]);

// //   const handleSendMessage = () => {
// //     if (!input.trim()) return;
// //     sendMessage(input);
// //     setInput("");
// //   };

// //   const handleFileUpload = (e) => {
// //     const file = e.target.files[0];
// //     if (file) uploadResume(file);
// //   };

// //   return (
// //     <div className="h-screen flex bg-[#0b0f19]">

// //       {/* Sidebar */}
// //       <div className="w-[240px] bg-[#111827] text-white flex flex-col p-4 border-r border-white/10">
// //         <h2 className="text-lg font-semibold mb-4">✨ Resume AI</h2>

// //         <button className="bg-white/10 hover:bg-white/20 transition p-2 rounded-lg text-sm">
// //           + New Chat
// //         </button>

// //         <div className="mt-6 text-xs text-gray-400">
// //           Upload a resume to start analysis
// //         </div>
// //       </div>

// //       {/* Main Content */}
// //       <div className="flex-1 flex items-center justify-center">

// //         <div className="w-full max-w-md h-[620px] backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-2xl flex flex-col overflow-hidden">

// //           {/* Header */}
// //           <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
// //             <h2 className="font-semibold text-white text-lg tracking-wide">
// //               🤖 Resume Analyzer
// //             </h2>

// //             <label className="cursor-pointer text-xs bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1 rounded-lg hover:opacity-90 transition">
// //               Upload
// //               <input
// //                 type="file"
// //                 accept="application/pdf"
// //                 className="hidden"
// //                 onChange={handleFileUpload}
// //               />
// //             </label>
// //           </div>

// //           {/* Chat */}
// //           <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-sm">

// //             {messages.length === 0 && (
// //               <div className="text-center text-gray-400 mt-16">
// //                 Upload your resume & start chatting 🚀
// //               </div>
// //             )}

// //             {messages.map((msg, index) => (
// //               <div
// //                 key={index}
// //                 className={`flex ${
// //                   msg.role === "user" ? "justify-end" : "justify-start"
// //                 }`}
// //               >
// //                 <div
// //                   className={`px-4 py-2 rounded-2xl max-w-[75%] shadow-md ${
// //                     msg.role === "user"
// //                       ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-br-none"
// //                       : "bg-white/10 text-gray-200 backdrop-blur-md border border-white/10 rounded-bl-none"
// //                   }`}
// //                 >
// //                   <div className="prose prose-sm max-w-none prose-invert">
// //                     <ReactMarkdown remarkPlugins={[remarkGfm]}>
// //                       {msg.content}
// //                     </ReactMarkdown>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}

// //             {/* Loader */}
// //             {loading && (
// //               <div className="flex items-center gap-2 text-gray-400 text-xs">
// //                 <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
// //                 <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-150"></span>
// //                 <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-300"></span>
// //                 Thinking...
// //               </div>
// //             )}

// //             <div ref={bottomRef} />
// //           </div>

// //           {/* Input */}
// //           <div className="p-3 border-t border-white/10 flex items-center gap-2 bg-white/5">

// //             <input
// //               type="text"
// //               value={input}
// //               onChange={(e) => setInput(e.target.value)}
// //               placeholder="Ask about your resume..."
// //               className="flex-1 bg-transparent border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
// //               onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
// //             />

// //             <button
// //               onClick={handleSendMessage}
// //               disabled={loading}
// //               className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full hover:scale-105 transition disabled:opacity-50"
// //             >
// //               ➤
// //             </button>

// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AiChatContainer;






import { useState, useEffect, useRef } from "react";
import { aiStore } from "../store/aiStore";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const AiChatContainer = () => {
  const [input, setInput] = useState("");
  const {
    sendMessage,
    uploadResume,
    messages,
    loading,
    clearChat,
  } = aiStore();

  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput("");
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) uploadResume(file);
  };

  const handleNewChat = () => {
    clearChat();
    setInput("");
  };

  return (
    <div className="h-screen flex bg-[#0b0f19]">

      {/* Sidebar */}
      <div className="w-[240px] bg-[#111827] text-white flex flex-col p-4 border-r border-white/10">
        <h2 className="text-lg font-semibold mb-4">✨ Resume AI</h2>

        <button
          onClick={handleNewChat}
          className="bg-white/10 hover:bg-white/20 transition p-2 rounded-lg text-sm"
        >
          + New Chat
        </button>

        <div className="mt-6 text-xs text-gray-400">
          Upload a resume to start analysis
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center">

        <div className="w-full max-w-8xl h-[685px] backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-2xl flex flex-col overflow-hidden">

          {/* Header */}
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <h2 className="font-semibold text-white text-lg tracking-wide">
              🤖 Resume Analyzer
            </h2>

            <label className="cursor-pointer text-xs bg-gradient-to-r from-indigo-700 to-purple-500 text-white px-3 py-1 rounded-lg hover:opacity-90 transition">
              Upload
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>
          </div>

          {/* Chat */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-sm">

            {messages.length === 0 && (
              <div className="text-center text-gray-400 mt-16">
                Upload your resume & start chatting 🚀
              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-2xl max-w-[75%] shadow-md ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-br-none"
                      : "bg-white/10 text-gray-200 backdrop-blur-md border border-white/10 rounded-bl-none"
                  }`}
                >
                  {/* Markdown */}
                  <div className="prose prose-sm max-w-none prose-invert">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}

            {/* Loader */}
            {loading && (
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-150"></span>
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-300"></span>
                Thinking...
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-white/10 flex items-center gap-2 bg-white/5">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your resume..."
              className="flex-1 bg-transparent border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            />

            <button
              onClick={handleSendMessage}
              disabled={loading}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full hover:scale-105 transition disabled:opacity-50"
            >
              ➤
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AiChatContainer;