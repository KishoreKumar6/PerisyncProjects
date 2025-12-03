"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

const userProfile = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();
  const [table, setTable] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          "https://twfroute.perisync.work/api/v1/acc/profile",
          {
            headers: {
              "Content-Type": "application/json",
              "X-App-Id": 2,
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSave = async () => {
    if (newPassword !== confirmPassword) {
      toast.error("New password does not match the confirm password");
      return;
    }

    try {
      const token = localStorage.getItem("water-firm");

      const payload = {
        oldPassword: currentPassword,
        newPassword: newPassword,
      };

      const response = await axios.put(
        "https://twfroute.perisync.work/api/v1/acc/profile/resetPassword",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password Updated successful!");
    } catch (error) {
      toast.error("Something went wrong.");
    }
  };

  const handleReset = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.delete(
        `https://twfroute.perisync.work/api/v1/acc/consumer/sessionDelete?sessionId=&userId=${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Deleted successfully:", response.data);
      router.push("/login");
      toast.success("Session Killed successful!");
    } catch (error) {
      toast.error("Kill Failed");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          "https://twfroute.perisync.work/api/v1/acc/consumer/sessionData?userId=2&page=1&size=5",
          {
            headers: {
              "Content-Type": "application/json",
              "X-App-Id": 2,
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setTable(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="w-full lg:w-[78%] mx-auto px-4 lg:px-0">
      <div className="border border-gray-200 w-full rounded-md">
        <div className="h-50 bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 rounded-t-md"></div>
        <div className="flex px-3">
          <Image src={data.url} width={100} height={100} alt="image" />
          <div className="py-3">
            <p className="text-lg">
              {data.firstName} <span>{data.lastName}</span>
            </p>
            <p className="text-gray-500 text-md">{data.name}</p>
          </div>
        </div>
      </div>

      {/* <div className="flex gap-5 mt-7">
        {tab.map((item, i) => (
          <div
            key={i}
            onClick={() => setActiveTab(item.title)}
            className="cursor-pointer"
          >
            {item.title}
          </div>
        ))}
      </div> */}

      <Tabs defaultValue="security" className="w-full mt-8">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {/* {profile} */}
        <TabsContent value="profile" className="w-full">
          <div className="border border-gray-200 rounded-md w-full py-4">
            <div className=" flex justify-between p-4">
              <h1 className="text-2xl">Personal Details</h1>
              <button>Edit</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:grid-cols-3 p-4 border-t border-gray-200">
              <div>
                <p className="text-gray-500">Username</p>
                <p>{data.firstName}</p>
              </div>
              <div>
                <p className="text-gray-500">First Name</p>
                <p>{data.firstName}</p>
              </div>
              <div>
                <p className="text-gray-500">Last Name</p>
                <p>{data.lastName}</p>
              </div>
              <div>
                <p className="text-gray-500 ">Family Size</p>
                <p>{data.familyParticipants}</p>
              </div>
              <div>
                <p className="text-gray-500 ">Mobile No</p>
                <p>{data.phoneNo || "---"}</p>
              </div>
              <div>
                <p className="text-gray-500">Email ID</p>
                <p>{data.email || "---"}</p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-amber-500 bg-orange-50 mt-5 rounded-md p-4">
              Please note that changing your email or phone number will disable
              two-factor authentication (2FA), and you won't be able to reset
              your password using the 'forgot password' option.
            </p>
          </div>
          <div className="border border-gray-200 rounded-md w-full py-4 mt-5">
            <div className=" flex justify-between p-4">
              <h1 className="text-2xl">System Information</h1>
            </div>

            <div className="border-t flex gap-5 border-gray-200 p-4">
              <p className="border w-full border-gray-200 rounded-md p-4">
                {new Date(data.updatedAt)
                  .toLocaleString("en-US", {
                    month: "2-digit",
                    day: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })
                  .replace(",", "")}
              </p>
              <p className="border border-gray-200  w-full rounded-md p-4">
                {data.role === "user" ? "Tenant" : "Admin"}
              </p>
            </div>
          </div>
        </TabsContent>

        {/* {security} */}
        <TabsContent value="security">
          {/* {Reset Password} */}
          <div className="p-4 border border-gray-200 rounded-md">
            <h2>Reset Password</h2>
            <div className="flex mt-5">
              <div>
                <Input
                  placeholder="Current Password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
                <Input
                  className="mt-3"
                  placeholder="New Password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <Input
                  className="mt-3"
                  placeholder="Confirm Password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <Button
                  variant="outline"
                  className="mt-3 mr-3"
                  onClick={handleReset}
                >
                  RESET
                </Button>
                <Button variant="outline" className="mt-3" onClick={handleSave}>
                  SAVE CHANGES
                </Button>
              </div>
              <div></div>
            </div>
          </div>

          {/* {Two step verfiction} */}
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between">
              <p>Two-steps verification</p>
              <Badge variant="destructive">Disabled</Badge>
            </div>
            <p></p>
          </div>

          {/* {Device} */}
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between">
              <p>Devices</p>
              <div onClick={() => handleDelete(data.id)}>
                <Button className="bg-red-600 hover:bg-red-700">
                  KILL ALL SESSIONS
                </Button>
              </div>
            </div>
            {/* <div className="">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Location</th>
                    
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>dd</td>
                  </tr>
                </tbody>
              </table>
            </div> */}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default userProfile;
