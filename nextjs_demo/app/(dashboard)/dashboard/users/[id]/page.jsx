import React from "react";

const page = async ({ params }) => {
  const { id } = await params;
  return <div>User Details {id}</div>;
};

export default page;
