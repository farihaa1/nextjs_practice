import React from "react";

const page = async () => {
  const res = await fetch("https://randomuser.me/api", {
    next: { revalidate: 10 },
  });
  const data = await res.json();

  console.log({ data });
  return (
    <div>
      ISR Page
      <div>
        <p>Email: {data?.results[0].email}</p>
        <p>Phone: {data?.results[0].phone}</p>
      </div>
    </div>
  );
};

export default page;
