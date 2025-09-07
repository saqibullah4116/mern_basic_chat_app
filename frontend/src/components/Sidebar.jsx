import React, { use, useEffect } from 'react'
import { useChatStore } from '../store/useChatStore';
import SidebarSkeleton from './skeletons/SidebarSkeleton';
import { User } from 'lucide-react';

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
  const onlineUsers = [];
  useEffect(() => {
    getUsers()
  }, [getUsers])
  console.log(users)
  console.log(selectedUser)
  if (isUsersLoading) return <SidebarSkeleton />
  return (
    <aside className='h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200'>
      <div className='flex w-full border-b border-base-300 p-5 gap-2'>
        <User />
        <span>Contacts</span>
      </div>

      {/* all the chat goes here */}
      <div className='overflow-y-auto py-3'>
        {users.map((user) => (
          <button
            key={user._id}
            onClick={() => setSelectedUser(user)}
            className={`
              w-full p-3 flex items-center gap-3
              hover:bg-base-300 transition-colors
              ${selectedUser?._id === user._id ? "bg-base-300 ring-8 ring-base-300" : ""}
            `}>
            <img  src={user.profilePic || "/avatar.png"} alt="is" className='size-10 rounded-full ring-1' />
            <div className='hidden lg:block text-left min-w-0'>
              <h1>{user.fullName}</h1>
              <p className='text-sm text-zinc-400'>online</p>
            </div>

          </button>
        ))}
      </div>
    </aside>
  )
}

export default Sidebar
