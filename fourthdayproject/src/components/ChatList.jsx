import { useState } from "react";
import {
  PlusIcon,
  ChevronDownIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

export default function ChatList({ chats, selectedChat, onSelectChat }) {
  const [activeId, setActiveId] = useState(selectedChat?.id);

  const handleSelect = (chat) => {
    setActiveId(chat.id);
    onSelectChat(chat);
  };

  return (
    <aside className="h-full flex flex-col bg-white">
      {/* Top bar */}
      <div className="px-4 pt-4 pb-3 border border-gray-300">
        <div className="flex items-center justify-between">
          <button className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-rose-100 text-rose-600 font-semibold grid place-items-center">
              R
            </div>
            <span className="text-md font-bold">Royalhr</span>
            <ChevronDownIcon className="h-4 w-4 text-gray-500" />
          </button>

          <button className="p-1 border-gray-300 rounded border hover:bg-gray-50">
            <PlusIcon className="h-5 w-5 text-gray-700" />
          </button>
        </div>

        {/* Search */}
        <div className="mt-4 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          <input
            className="w-full pl-10 pr-3 py-2 bg-gray-50 border rounded-lg placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 border-gray-300"
            placeholder="Search by contact"
          />
        </div>

        {/* Status + filter */}
        <div className="mt-3 flex items-center justify-between">
          <select className="inline-flex items-center gap-1 text-sm text-gray-700">
            <option>All Status</option>
          </select>

          <button className="p-2 rounded-md hover:bg-gray-50">
            <FunnelIcon className="h-5 w-5 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Chats */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {chats.map((c) => {
          const active = c.id === activeId;
          return (
            <button
              key={c.id}
              onClick={() => handleSelect(c)}
              className={`relative w-full text-left bg-white border border-gray-300 rounded-xl p-3 shadow-sm hover:shadow transition ${
                active ? "ring-1 ring-indigo-600 bg-indigo-50/40" : ""
              }`}
            >
              {active && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-indigo-500 rounded"></span>
              )}

              <div className="flex items-start gap-3">
                <img
                  src={c.avatar}
                  alt={c.name}
                  className="h-10 w-10 rounded-full object-cover"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <p className="font-semibold truncate">{c.name}</p>
                    <span className="ml-auto text-xs text-gray-500">
                      {c.time}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 truncate">{c.message}</p>

                  <div className="mt-2 flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium bg-gray-100 text-gray-700">
                      {c.role}
                    </span>

                    {c.unread > 0 && (
                      <span className="ml-auto inline-flex items-center justify-center h-6 min-w-[1.5rem] px-1 rounded-full bg-blue-500 text-white text-xs font-semibold">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
