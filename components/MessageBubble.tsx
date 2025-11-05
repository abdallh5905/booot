import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';
  const bubbleClasses = isUser
    ? 'bg-blue-500 text-white rounded-br-none self-end'
    : 'bg-gray-200 text-gray-800 rounded-bl-none self-start';

  const alignmentClasses = isUser ? 'items-end' : 'items-start';

  return (
    <div className={`flex flex-col mb-4 ${alignmentClasses}`}>
      <div
        className={`max-w-[70%] md:max-w-[60%] p-3 rounded-lg shadow-md break-words whitespace-pre-wrap ${bubbleClasses}`}
      >
        {message.text}
        {/* Render grounding chunks (sources) for bot messages */}
        {!isUser && message.groundingChunks && message.groundingChunks.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-300 text-xs text-gray-600">
            <p className="font-semibold mb-1">مصادر المعلومات:</p>
            <ul className="list-disc list-inside space-y-1">
              {message.groundingChunks.map((chunk, index) => (
                // Only render if chunk.web exists and has a uri
                chunk.web && chunk.web.uri && (
                  <li key={index}>
                    <a
                      href={chunk.web.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:underline"
                      aria-label={`المصدر: ${chunk.web.title || chunk.web.uri}`}
                    >
                      {/* Use title or hostname if uri exists, otherwise a generic fallback */}
                      {chunk.web.title || new URL(chunk.web.uri).hostname}
                    </a>
                  </li>
                )
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className={`text-xs text-gray-500 mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
        {message.timestamp.toLocaleTimeString()}
      </div>
    </div>
  );
};

export default MessageBubble;