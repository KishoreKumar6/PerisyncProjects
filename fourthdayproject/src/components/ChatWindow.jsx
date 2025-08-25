export default function ChatWindow() {
  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b p-4 font-bold">
        Apply for Product Designer
      </div>
      <div className="p-4 flex-1 overflow-y-auto">
        <p>Hey Royal,</p>
        <p className="mt-2 text-gray-700">
          Thanks for selecting me for Screening Step. I’m excited for the next interview...
        </p>
      </div>
      <div className="border-t p-4 flex">
        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 border p-2 rounded"
        />
        <button className="ml-2 px-4 py-2 bg-blue-500 text-white rounded">
          Send
        </button>
      </div>
    </div>
  );
}
