import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import moment from "moment";

const QuestionDetail = () => {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const token = localStorage.getItem("loginToken");
        const sidToken = localStorage.getItem("loginSidToken");

        const res = await axios.get(
          `https://zz.perisync.work/api/v1/open/answer/${id}`,
          {
            headers: {
              At: token,
              "Content-Type": "application/json",
              Sid: sidToken,
            },
          }
        );
        setQuestion(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestion();
  }, [id]);

  if (loading) return <p className="p-4">Loading question...</p>;

  if (!question) return <p className="p-4">No question found</p>;

  return (
    <div className="p-4">
      <div className="flex gap-5">
        <p className="mb-2">Question: #{question.question.ID}</p>
        <p className="text-white bg-green-500 rounded-full font-semibold px-2">
          {question.question.Category.Name}
        </p>
        {/* <p>{question.answers[0].ApprovedBy.at(-1)}</p> */}
        <p>
          {
            question.answers[0].ApprovedBy[
              question.answers[0].ApprovedBy.length - 1
            ]
          }
        </p>
      </div>
      <h2 className="text-xl font-bold mb-4">{question.question?.Title}</h2>
      <p className="mb-2 text-sm text-gray-500">
        Created At: {moment(question.question.CreatedAt).format("LLL")}
      </p>
      <p>{question.question.DetailedQuestion}</p>
      <div>
        <p className="font-semibold mt-5">Title: {question.question?.Title}</p>
      </div>
      <p className="font-semibold">Answers:</p>
      <div
        contentEditable="true"
        dangerouslySetInnerHTML={{ __html: question.answers[0].Answer }}
      ></div>
    </div>
  );
};

export default QuestionDetail;
