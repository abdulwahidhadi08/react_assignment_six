import React, { useState } from "react";

const ClickTracker = () => {
  const [click, Setclick] = useState(0);
  return (
    <div className="border mt-30 rounded-2xl w-[30%] m-auto bg-white shadow-2xl justify-center">
      <h1 className="text-center text-bold text-2xl font-bold">
        Click Tracker
      </h1>
      <p className="text-center" onClick={click}>
        click:{click}
      </p>
      <div className="flex">
        <button
          onClick={() => Setclick((prev) => prev + 1)}
          className="border text-white p-2 bg-green-500 rounded-lg m-auto"
        >
          save{" "}
        </button>
        <button
          onClick={() => Setclick((prev) => prev + 1)}
          className="border  text-white p-2 bg-blue-700 rounded-lg m-auto"
        >
          share
        </button>
        <button
          onClick={() => Setclick((prev) => prev + 1)}
          className="border  text-white p-2 bg-purple-600 rounded-lg m-auto"
        >
          suscribe
        </button>
      </div>
    </div>
  );
};

export default ClickTracker;
