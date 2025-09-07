import { useEffect, useRef } from 'react'
import { useChatStore } from '../store/useChatStore';
import MessageInput from './MessageInput';
import MessageSkeleton from './skeletons/MessageSkeleton';
import ChatHeader from './ChatHeader ';
import { useAuthStore } from '../store/useAuthStore';

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessages(selectedUser._id);
    // subscribeToMessages();
    // return () => unsubscribeFromMessages();
  }, [selectedUser._id, getMessages, 
    // subscribeToMessages, unsubscribeFromMessages
  ]);
  if (isMessagesLoading) {
    return (
      <div className="flex-1 flex flex-col overflow-auto">
        <ChatHeader />
        <MessageSkeleton/>
        <MessageInput />
      </div>
    );
  }
  return (
    <div className='w-full'>
      <ChatHeader />
      chat container
       <MessageInput />
    </div>
  )
}

export default ChatContainer
