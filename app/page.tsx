"use client";

import { useState, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  X,
  MessageCircle,
  Send,
  Loader2,
  ArrowDownCircleIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "@ai-sdk/react";
import LandingSections from "@/components/LandingSections";

export default function Chat() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showChatIcon, setShowChatIcon] = useState(true);
  const chatIconRef = useRef(null);

  const { messages, input, handleInputChange, handleSubmit, error, reload, stop, isLoading } = useChat({ api: '/api/gemini' });

  const toggleIcon = () => {
    setIsChatOpen(!isChatOpen);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <LandingSections />
      
      {showChatIcon && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-4 right-4 z-50"
        >
          <Button
            onClick={toggleIcon}
            className="p-0 bg-transparent hover:bg-transparent border-none shadow-none"
            variant="ghost"
          >
            {!isChatOpen ? (
              <img src="/icon1.webp" alt="chatbot" className="w-20 h-20 rounded-full" />
            ) : (
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-4 mr-4">
                <ArrowDownCircleIcon className="w-8 h-8 text-white" />
              </div>
            )}
          </Button>
        </motion.div>
      )}

      {isChatOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-28 right-4 z-50 w-96"
        >
          <Card className="w-full border shadow-xl bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-4 py-3 border-b">
              <CardTitle className="text-base font-semibold">Chat with NoteWorthy AI</CardTitle>
              <Button 
                onClick={toggleIcon} 
                variant="ghost" 
                size="sm"
                className="h-6 w-6 p-0 hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            
            <CardContent className="px-4 py-0">
              <ScrollArea className="h-80 w-full">
                <div className="pr-4 py-4">
                  {messages.length === 0 ? (
                    <div className="flex items-center justify-center h-64 text-gray-500 text-sm">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4" />
                        <span>No messages yet.</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[85%] px-3 py-2 rounded-lg text-sm ${
                              message.role === 'user'
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            <ReactMarkdown remarkPlugins={[remarkGfm]} children={message.content}>
                              {message.content}
                            </ReactMarkdown>
                          </div>
                        </div>
                      ))}
                      {isLoading && (
                        <div className="flex justify-start">
                          <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg">
                            <Loader2 className="w-4 h-4 animate-spin" />
                          </div>
                        </div>
                      )}
                      {error && 
                      <div className="w-full items-center flex justify-center gap-3">
                        <div>An error occurred</div>
                        <button className="underline" type="button" onClick={() => reload()}>
                        Retry
                        </button>
                      </div>
                      }
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
            
            <CardFooter className="px-4 py-3 border-t bg-gray-50">
              <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
                <Input
                  value={input}
                  onChange={handleInputChange}
                  className="flex-1 text-sm"
                  placeholder="Type your message here..."
                  disabled={isLoading}
                />
                <Button 
                  type="submit" 
                  size="sm"
                  disabled={isLoading || !input.trim()}
                  className="px-3 py-1 h-9"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </form>
            </CardFooter>
          </Card>
        </motion.div>
      )}
    </div>
  );
}