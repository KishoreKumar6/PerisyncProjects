import React from "react";
import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";

// type - small, big
const MessageRow = ({ msg, width, widthFull, block, hidden }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/messages/${msg.ID}`);
  };

  return (
    <>
      <div
        onClick={handleClick}
        className={`lg:flex items-start justify-between border-b py-2 border-gray-300 hover:bg-gray-50 cursor-pointer relative`}
      >
        <div className={`w-full lg:w-1/4 `}>
          <div className="flex justify-between">
            <p
              className={
                String(msg.Read) === "false"
                  ? "font-bold text-sm"
                  : "text-gray-400 font-semibold text-sm"
              }
            >
              {msg.From?.Name || "Unknown"}
            </p>
            <p
              className={
                String(msg.Read) === "false"
                  ? " text-xs md:hidden"
                  : "text-gray-400 text-xs md:hidden"
              }
            >
              {new Date(msg.Created).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          {msg.To?.map((add, ind) => (
            <div key={ind}>
              <p
                className={
                  String(msg.Read) === "false"
                    ? "text-xs truncate"
                    : "text-gray-500 text-xs truncate"
                }
              >
                To: {add.Address}
              </p>
            </div>
          ))}
        </div>

        <div className={`w-full lg:w-2/4 `}>
          <p
            className={`${
              String(msg.Read) === "false"
                ? "font-bold text-sm"
                : "text-gray-500 font-semibold text-sm"
            } clamp-1`}
          >
            {msg.Subject}
          </p>
          <p
            className={`text-xs ${
              String(msg.Read) === "false" ? "" : "text-gray-400"
            } clamp-1`}
          >
            {msg.Snippet}
          </p>
        </div>

        <div
          className={`w-1/12 lg:flex justify-end items-start space-x-6 hidden  `}
        >
          <p
            className={
              String(msg.Read) === "false"
                ? "text-xs text-gray-800"
                : "text-gray-400 text-xs"
            }
          >
            {(msg.Size / 1024).toFixed(1)} KB
          </p>
        </div>

        <div
          className={` w-1/12   lg:flex justify-end items-start space-x-6 hidden `}
        >
          <p
            className={
              String(msg.Read) === "false"
                ? "text-xs text-gray-800"
                : "text-gray-400 text-xs"
            }
          >
            {formatDistanceToNow(new Date(msg.Created), {
              addSuffix: true,
            })}
          </p>
        </div>
      </div>
    </>
  );
};

export default MessageRow;
