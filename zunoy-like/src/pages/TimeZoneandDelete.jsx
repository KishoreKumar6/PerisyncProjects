import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Trash2 } from "lucide-react";

function cls(...xs) {
  return xs.filter(Boolean).join(" ");
}

const TimeZoneandDelete = () => {
  const [account, setAccount] = useState(null);

  const { isDark } = useOutletContext();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteRequested, setDeleteRequested] = useState(false);
  const [deleteMsg, setDeleteMsg] = useState("");
    const [timezones, setTimezones] = useState([]);
  
  const [timezone, setTimezone] = useState("");

  const cardBg = isDark ? "bg-gray-800" : "bg-white";
  const cardBorder = isDark ? "border-gray-700" : "border-gray-200";
  const body = isDark ? "text-gray-300" : "text-gray-600";
  const heading = isDark ? "text-gray-100" : "text-gray-900";
  const sub = isDark ? "text-gray-400" : "text-gray-500";

  const handleSaveTimezone = async () => {
    if (!timezone) return;

    const tzObj = timezones.find(
      (tz) =>
        tz.label === timezone ||
        tz.name === timezone ||
        tz.tzCode === timezone ||
        tz.value === timezone
    );

    if (!tzObj) {
      setMessage("Invalid timezone selection");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const token = localStorage.getItem("zunoyToken");
      if (!token) throw new Error("No token found. Please login again.");

      const res = await axios.put(UPDATE_URL, tzObj, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.data?.msg === "success") {
        setMessage("Timezone updated successfully!");
        setAccount((prev) => ({
          ...prev,
          timeZone: tzObj,
        }));
      } else {
        setMessage("Failed to update timezone");
      }
    } catch (err) {
      console.error("Error updating timezone:", err);
      setMessage("Error updating timezone");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteOrRevoke = async () => {
    try {
      setDeleting(true);
      setDeleteMsg("");
      const token = localStorage.getItem("zunoyToken");
      if (!token) throw new Error("No token found. Please login again.");

      if (!deleteRequested) {
        const res = await axios.delete(DELETE_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (res.data?.msg === "success") {
          setDeleteRequested(true);
          setDeleteMsg("Account deletion requested successfully!");
        } else {
          setDeleteMsg("Failed to request account deletion");
        }
      } else {
        const res = await axios.delete(REVOKE_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (res.data?.msg === "success") {
          setDeleteRequested(false);
          setDeleteMsg("Account deletion revoked successfully!");
        } else {
          setDeleteMsg("Failed to revoke deletion");
        }
      }
    } catch (err) {
      console.error("Error handling delete/revoke:", err);
      setDeleteMsg("Error handling delete/revoke");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div
        className={cls(
          "rounded-lg p-4 md:p-6 space-y-4 mt-5 ml-4 border",
          cardBg,
          cardBorder,
          body
        )}
      >
        <div className="flex justify-between border-b pb-2 border-gray-300">
          <h3 className={cls("font-semibold text-lg", heading)}>
            Preferred Timezone
          </h3>
          <button
            onClick={handleSaveTimezone}
            disabled={saving}
            className={cls(
              "px-4 py-2 rounded-lg cursor-pointer text-sm",
              saving
                ? "bg-gray-500 text-white"
                : isDark
                ? "bg-gray-700 border border-blue-500 text-blue-400 hover:bg-gray-600"
                : "bg-white border border-blue-500 text-blue-600 hover:bg-gray-100"
            )}
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className={cls("text-sm", sub)}>
            Choose your local timezone. We'll automatically adjust displayed
            times from UTC.
          </p>
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <p
              className={cls(
                "px-2 py-2 rounded-lg text-sm",
                cardBorder,
                cardBg,
                heading
              )}
            >
              {account.timeZone?.label}
            </p>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className={cls(
                "rounded-lg px-3 py-2 w-full md:w-auto cursor-pointer border",
                cardBorder,
                isDark ? "bg-gray-700 text-gray-200" : "bg-white text-gray-700"
              )}
            >
              {timezones.length > 0 ? (
                timezones.map((tz, idx) => (
                  <option key={idx} value={tz.value || tz.tzCode || tz.label}>
                    {tz.label || tz.name || tz.tzCode}
                  </option>
                ))
              ) : (
                <option>Loading timezones...</option>
              )}
            </select>
          </div>
        </div>

        {message && (
          <p className="text-sm mt-2 text-green-500 font-medium">{message}</p>
        )}
      </div>

      {/* Delete Account */}
      <div
        className={cls(
          "rounded-lg p-4 md:p-6 space-y-4 ml-4 mt-5 border",
          cardBg,
          cardBorder,
          body
        )}
      >
        <h3
          className={cls(
            "font-semibold text-lg border-b pb-2 border-gray-300",
            heading
          )}
        >
          Delete your Account
        </h3>
        <p className={cls("text-sm md:text-base", sub)}>
          Deleting your Zunoy account is permanent and will remove all your
          data. If you proceed, you can still cancel before it’s finalized.
        </p>
        <button
          onClick={handleDeleteOrRevoke}
          disabled={deleting}
          className={cls(
            "px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium cursor-pointer",
            deleteRequested
              ? "bg-yellow-500 hover:bg-yellow-400 text-white"
              : "bg-red-600 hover:bg-red-700 text-white"
          )}
        >
          <Trash2 size={16} />
          {deleting
            ? "Processing..."
            : deleteRequested
            ? "Cancel Deletion"
            : "Request Account Deletion"}
        </button>
        {deleteMsg && (
          <p className="text-sm mt-2 text-blue-400 font-medium">{deleteMsg}</p>
        )}
      </div>
    </div>
  );
};

export default TimeZoneandDelete;
