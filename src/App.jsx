import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([""]);

  function handleSubmit(e) {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);

    setDetails("");
    setTitle("");
  }

  function handleDelete(idx) {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }
  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
        className="flex gap-4 lg:w-1/2 p-10 flex-col items-start"
      >
        <h1 className="text-4xl mb-2 font-bold ">Add a Note</h1>

        <input
          className="px-5 w-full font-medium py-2 border-2 outline-none rounded"
          type="text"
          placeholder="Enter the title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        ></input>

        <textarea
          className="px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none  rounded"
          type="text"
          placeholder="Enter the details"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>

        <button className="bg-white active:scale-95 font-medium w-full outline-none text-black px-5 py-2 rounded">
          Add Note
        </button>
      </form>

      <div className="lg:w-1/2 lg:border-l-2  p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto">
          {task.map(function (ele, idx) {
            return (
              <div
                key={idx}
                className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRScg-F0-n7uC3MnEu_TQl_-7bxIAmE54TlBQ&s)] "
              >
                <h3 className="leading-tight text-lg font-bold mt-6">
                  {ele.title}
                </h3>
                <p className=" leading-tight text-xs font-semibold text-gray-600 ">
                  {ele.details}
                </p>

                <button
                  className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white"
                  onClick={() => {
                    handleDelete(idx);
                  }}
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
