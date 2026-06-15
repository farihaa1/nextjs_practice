import React from "react";

const page = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await res.json();

  console.log({ data });

  return (
    <div>
      Server Page
      <div>
        <p>Name: {data?.name}</p>
        <p>Email: {data?.email}</p>
      </div>
    </div>
  );
};

export default page;
