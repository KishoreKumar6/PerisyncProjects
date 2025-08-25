import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { FaSkype } from "react-icons/fa";

export default function ContactDetails({ contact, onClose }) {
  if (!contact) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        Select a contact to view details
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white p-5 border border-gray-200">
      {/* Close button (only show on small screens) */}
      <div className="flex justify-end sm:hidden">
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 border rounded px-2 py-1 cursor-pointer"
        >
          ✕
        </button>
      </div>

      {/* Profile */}
      <div className="flex flex-col items-center">
        <img
          src={contact.avatar}
          alt={contact.name}
          className="h-16 w-16 rounded-full"
        />
        <h2 className="mt-2 font-bold text-xl">{contact.name}</h2>
        <p className="text-sm text-gray-500">{contact.appliedTime}</p>
      </div>

      {/* Applied Jobs */}
      <div className="mt-6">
        <h3 className="text-md font-semibold text-gray-800">Applied Jobs</h3>
        <div className="mt-2 border-gray-200 rounded-lg p-3 bg-gray-100">
          <p className="font-medium">{contact.jobTitle}</p>
          <p className="text-xs text-gray-400">{contact.jobType}</p>
        </div>

        <div className="mt-3 p-3 border border-gray-200 rounded-lg">
          <div className="flex justify-between">
            <p className="text-xs text-gray-500">Status</p>
            <span className="text-xs text-gray-500 relative bottom-7">
              <span className="rounded-full text-5xl text-blue-500 mr-3">
                .
              </span>
              {contact.status}
            </span>
          </div>

          {/* Progress bar */}
          <div className="flex gap-1 mt-1">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className={`h-3 w-7 ${
                  idx < contact.progress ? "bg-blue-500" : "bg-gray-200"
                } ${idx === 0 ? "rounded-l-2xl" : ""} ${
                  idx === 4 ? "rounded-r-2xl" : ""
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Contact Details */}
      <div className="mt-6">
        <h3 className="text-md font-bold text-gray-800">Contact Details</h3>
        <div className="mt-3 space-y-3">
          <DetailItem
            icon={<EnvelopeIcon className="h-5 w-5 text-gray-400" />}
            label="Email"
            value={contact.email}
          />
          <DetailItem
            icon={<PhoneIcon className="h-5 w-5 text-gray-400" />}
            label="Phone"
            value={contact.phone}
          />
          <DetailItem
            icon={<MapPinIcon className="h-5 w-5 text-gray-400" />}
            label="Address"
            value={contact.address}
          />
          <DetailItem
            icon={<FaSkype className="h-5 w-5 text-gray-400" />}
            label="Skype"
            value={contact.skype}
          />
        </div>
      </div>

      {/* Notes */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-gray-500">Notes</h3>
        <textarea
          placeholder="Write something"
          className="w-full mt-2 border border-gray-200 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          rows={2}
        />
      </div>
    </div>
  );
}

function DetailItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="border border-gray-400 rounded-full p-1">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-md">{value}</p>
      </div>
    </div>
  );
}
