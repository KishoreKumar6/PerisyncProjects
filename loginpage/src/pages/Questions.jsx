import React, { useState, useEffect } from "react";
import axios from "axios";
import moment from "moment";
import { useNavigate } from "react-router-dom";

const Questions = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [word, setWord] = useState("");
  const navigate = useNavigate();

  const API_URL = `https://zz.perisync.work/api/v1/question/all?page=1&size=200&searchKey=${word}`;

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const token = localStorage.getItem("loginToken");
        if (!token) throw new Error("No token found. Please login again.");

        const sidToken = localStorage.getItem("loginSidToken");
        if (!sidToken) throw new Error("No token found. Please login again.");

        const res = await axios.get(API_URL, {
          headers: {
            At: token,
            "Content-Type": "application/json",
            Sid: sidToken,
          },
        });

        setQuestions(res.data?.list || []);
      } catch (err) {
        console.error("Error fetching Questions:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [word]);

  if (loading) {
    return <p className="p-4">Loading questions...</p>;
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Questions</h2>
      <div>
        <input
          type="text"
          className="border border-gray-300 rounded-lg px-3 py-1 w-[40%] mb-5 focus:outline-none focus:ring-2 ring-blue-500"
          placeholder="search"
          onChange={(e) => setWord(e.target.value)}
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 text-sm">
          <tbody>
            {questions.length > 0 ? (
              questions.map((q, idx) => (
                <tr
                  key={q.id || idx}
                  onClick={() => navigate(`/question/${q.ID}`)}
                  className="cursor-pointer hover:bg-gray-50"
                >
                  <td className="border border-gray-300 px-4 py-2">
                    {idx + 1}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">{q.ID}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    {q.Title}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {moment(q.CreatedAt).format("LLL")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="3"
                  className="text-center border border-gray-300 px-4 py-2"
                >
                  No questions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Questions;
