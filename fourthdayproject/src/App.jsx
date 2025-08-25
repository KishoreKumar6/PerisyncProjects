import { useState } from "react";
import ChatList from "./components/ChatList";
import ContactDetails from "./components/ContactDetails";
import ChatDetail from "./components/ChatDetail";

const chats = [
  {
    id: 1,
    name: "Jacob Jones",
    role: "Product Designer",
    message: "I'm Excited to see you in Interview!",
    time: "12:32",
    unread: 5,
    avatar: "https://i.pravatar.cc/80?img=15",
    applied: "Applied yesterday",
    subject: "Apply for Product Designer",
    body: `Hey Royal,

Thanks for selecting me for Screening Step. I'm excited for the next interview sessions. As the part of design interview, I have asked for more additional files by the interviewer. So, I have attached the files below.

Let me know if anything more you need from me. Looking forward to work with this company.

Thanks,
Jacob Jones`,
  },
  {
    id: 2,
    name: "Brooklyn Simmons",
    role: "Senior Product Designer",
    message: "Hey Royal, Thanks for selecting..",
    time: "12:32",
    unread: 0,
    avatar: "https://i.pravatar.cc/80?img=5",
    applied: "Applied a week ago",
    subject: "Apply for Senior Product Designer",
    body: `Hey Royal,

Thanks for the opportunity to interview for the Senior Product Designer role. I am very interested in this position and have attached the requested documents.

Best regards,
Brooklyn Simmons`,
  },
  {
    id: 3,
    name: "Arlene McCoy",
    role: "Motion Designer",
    message: "Oh, Although I'm Happy with that!",
    time: "12:32",
    unread: 5,
    avatar: "https://i.pravatar.cc/80?img=1",
    applied: "Applied 2 days ago",
    subject: "Apply for Motion Designer",
    body: `Hello Royal,

I really appreciate you considering my application for Motion Designer. I've attached my design samples below.

Thanks,
Arlene McCoy`,
  },
];

const contacts = [
  {
    name: "Jacob Jones",
    avatar: "https://i.pravatar.cc/80?img=15",
    appliedTime: "Applied yesterday",
    jobTitle: "Product Designer",
    jobType: "Full Time · Thornridge Cir, Shiloh",
    status: "Screening",
    progress: 3,
    email: "jacob.jones@example.com",
    phone: "(229) 555-0101",
    address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
    skype: "/jacobjones",
  },
  {
    name: "Brooklyn Simmons",
    avatar: "https://i.pravatar.cc/80?img=5",
    appliedTime: "Applied a week ago",
    jobTitle: "Senior Product Designer",
    jobType: "Full Time · Thornridge Cir, Shiloh",
    status: "Screening",
    progress: 4,
    email: "hi.royal@gmail.com",
    phone: "(229) 555-0109",
    address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
    skype: "/royalparvej",
  },
  {
    name: "Arlene McCoy",
    avatar: "https://i.pravatar.cc/80?img=1",
    appliedTime: "Applied 2 days ago",
    jobTitle: "Motion Designer",
    jobType: "Full Time · Thornridge Cir, Shiloh",
    status: "Interview",
    progress: 5,
    email: "arlene.mccoy@example.com",
    phone: "(229) 555-0115",
    address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
    skype: "/arlenemccoy",
  },
];

export default function App() {
  const [selectedChat, setSelectedChat] = useState(chats[1]);

  // Find the matching contact for the selected chat
  const selectedContact = contacts.find(
    (contact) => contact.name === selectedChat.name
  );

  return (
    <div className="h-screen flex">
      {/* Chat List */}
      <div className="hidden sm:block sm:w-2/5">
        <ChatList
          chats={chats}
          selectedChat={selectedChat}
          onSelectChat={setSelectedChat}
        />
      </div>

      {/* Chat Details */}
      <div className="w-full sm:w-3/5 lg:w-4/5">
        <ChatDetail chat={selectedChat} />
      </div>

      {/* Contact Details */}
      <div className="hidden lg:block lg:w-1/5 bg-white">
        {selectedContact && <ContactDetails contact={selectedContact} />}
      </div>
    </div>
  );
}
