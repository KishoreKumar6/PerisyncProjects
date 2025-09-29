import { useEffect, useState } from "react";
import "./App.css";
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  Eye,
  Trash2,
  X,
  Menu,
} from "lucide-react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState([]);
  const [total, setTotal] = useState(0);
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get(
          `https://znginx.perisync.work/5pquFobQ/api/v1/messages`,
          {
            params: {
              limit: 50,
            },
          },
          // {
          //   headers: {
          //     "Content-Type": "application/json",
          //     TE: "trailers",
          //   },
          //   withCredentials: false,
          // },
        );

        if (response.data) {
          console.log(response);
          setMessage(response.data.messages);
          setTotal(response.data);
        } else {
          setMessage([]);
        }
      } catch (error) {
        console.error("failed");
        console.error("Error fetching messages", error);
        setMessage([]);
      }
    };

    fetchMessages();
  }, []);

  console.log(message);
  return (
    <div>
      <header>
        <div className="bg-blue-950 text-white flex px-4 py-2 justify-between">
          {/* Left */}
          <div>
            <a aria-current="page" href="/" className="flex gap-5">
              <img
                src="https://mailpit.perisync.work/mailpit.svg"
                alt="Mailpit"
                className="h-10 w-10"
              />
              <span className="text-xl font-bold text-white/80 hover:text-white transition-all flex items-center">
                Mailpit
              </span>
            </a>
          </div>

          {/* Center */}
          <div className="flex-1 mx-4">
            <input
              type="text"
              placeholder="Search mailbox"
              className="lg:ml-40 w-full lg:w-[62%] bg-white text-slate-800 rounded-l-md py-2 pl-3 pr-8 focus:outline-none"
            />
          </div>

          {/* Right */}
          {!showSidebar && (
            <div className="hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="bg-white text-lg text-black flex items-center w-20 h-8 rounded-sm px-2">
                  <select>
                    <option>25</option>
                    <option>50</option>
                    <option>100</option>
                    <option>200</option>
                  </select>
                </div>
                <p>1-50 of 177</p>
                <div className="flex gap-2">
                  <div className="border border-gray-400 px-2 py-1 rounded-md h-9 cursor-pointer hover:bg-white">
                    <ChevronLeft className="hover:text-black" />
                  </div>
                  <div className="border border-gray-400 px-2 py-1 rounded-md h-9 cursor-pointer hover:bg-white">
                    <ChevronRight className="hover:text-black" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <section className="px-3 py-2">
        <div className="flex gap-10">
          <div className="md:hidden ">
            <button
              className="cursor-pointer"
              onClick={() => setShowSidebar(!showSidebar)}
            >
              {showSidebar ? <X /> : <Menu />}
            </button>
          </div>

          {showSidebar && (
            <div className="md:hidden absolute h-screen top-22 w-130 bg-white p-6 border z-50">
              <div className="border rounded-lg ">
                <div className="flex gap-4 justify-between rounded-t-lg border  bg-blue-950 text-white px-5 py-2">
                  <div className="flex gap-4">
                    <div>
                      <Mail size={20} className="flex items-center " />
                    </div>
                    <p className="font-semibold">Inbox</p>
                  </div>
                  <div>
                    <p className="bg-gray-900 px-2 text-sm">{total.unread}</p>
                  </div>
                </div>
                <div className="flex gap-4 px-5 py-3">
                  {" "}
                  <Eye />
                  <p className="font-semibold text-gray-700">Mark all read</p>
                </div>
                <div className="flex gap-4 px-5 py-3">
                  {" "}
                  <Trash2 />
                  <p>Delete all</p>
                </div>

                <div className="absolute bottom-0 flex items-center justify-between px-3 py-2">
                  <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-slate-800">
                    <Info size={16} /> <span>About</span>
                  </button>
                  <div className="ml-20 flex items-center space-x-2">
                    <button className="p-1 rounded hover:bg-gray-200 border border-gray-400">
                      <Bell size={18} />
                    </button>
                    <button className="p-1 rounded hover:bg-gray-200 border border-gray-400">
                      <Settings size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!showSidebar && (
            <div className="border border-gray-300 rounded-lg md:h-[20%] lg:h-[20%] w-[58%]  hidden md:block">
              <div className="flex gap-4 justify-between rounded-t-lg  bg-blue-950 text-white px-5 py-2">
                <div className="flex gap-4">
                  <div>
                    <Mail size={20} className="flex items-center " />
                  </div>
                  <p className="font-semibold">Inbox</p>
                </div>
                <div>
                  <p className="bg-gray-900 px-2 text-sm">{total.unread}</p>
                </div>
              </div>
              <div className="flex gap-4 px-5 py-3">
                {" "}
                <Eye />
                <p className="font-semibold text-gray-700">Mark all read</p>
              </div>
              <div className="flex gap-4 px-5 py-3">
                {" "}
                <Trash2 />
                <p>Delete all</p>
              </div>
            </div>
          )}

          <div className="">
            {message.map((msg, id) => {
              console.log(msg.Read);
              return (
                <div
                  key={id}
                  className="p-2 mb-2 grid grid-col-1 lg:grid-cols-4 gap-1 lg:gap-12 relative border-b border-gray-300"
                >
                  <div className="">
                    <p
                      className={
                        String(msg.Read) === "false"
                          ? "font-bold text-sm"
                          : "text-gray-400 font-extrabold text-sm"
                      }
                    >
                      {msg.From.Name}
                    </p>
                    <p>
                      {msg.To.map((add, ind) => (
                        <div
                          key={ind}
                          className={
                            String(msg.Read) === "false"
                              ? "font-bold text-sm"
                              : "text-gray-500 text-sm "
                          }
                        >
                          To: {add.Address}
                        </div>
                      ))}
                    </p>
                  </div>
                  <div>
                    <p
                      className={
                        String(msg.Read) === "false"
                          ? "font-bold text-sm"
                          : "text-gray-400 font-extrabold text-sm"
                      }
                    >
                      {msg.Subject}
                    </p>
                    <p
                      className={
                        String(msg.Read) === "false"
                          ? " text-sm lg:w-[255%]"
                          : "text-gray-400 text-sm  lg:w-[255%]"
                      }
                    >
                      {" "}
                      {msg.Snippet}
                    </p>
                  </div>
                  <div>
                    <p
                      className={
                        String(msg.Read) === "false"
                          ? "font-bold text-sm absolute right-30 hidden lg:flex"
                          : "text-gray-400 font-extrabold text-sm absolute right-30 hidden lg:flex"
                      }
                    >
                      {(msg.Size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <div>
                    <p
                      className={
                        String(msg.Read) === "false"
                          ? "font-bold text-sm absolute right-3 hidden lg:block"
                          : "text-gray-400 font-extrabold text-sm absolute right-3 hidden lg:block"
                      }
                    >
                      {new Date(msg.Created).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
