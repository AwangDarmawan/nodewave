import React from "react";
import { CheckCircle, XCircle } from "lucide-react";

export default function TodoApp() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-[380px] rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="text-center text-2xl font-bold mb-4 text-blue-700">To Do</h1>

        {/* Input Add Task */}
        <div className="flex items-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Add a new task"
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Add Todo
          </button>
        </div>

        {/* Todo Items (Static Example) */}
        <ul className="space-y-2">
          {/* Todo 1 */}
          <li className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">
            <div className="flex items-center gap-2">
              <input type="checkbox" checked readOnly className="accent-blue-500" />
              <span className="text-sm line-through text-gray-400">Hello</span>
            </div>
            <CheckCircle className="text-green-500 w-5 h-5" />
          </li>

          {/* Todo 2 */}
          <li className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">
            <div className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              <span className="text-sm text-gray-800">This</span>
            </div>
            <XCircle className="text-red-500 w-5 h-5 cursor-pointer" />
          </li>

          {/* Todo 3 */}
          <li className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">
            <div className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              <span className="text-sm text-gray-800">Good</span>
            </div>
            <XCircle className="text-red-500 w-5 h-5 cursor-pointer" />
          </li>
        </ul>

        {/* Delete Selected */}
        <button className="mt-4 text-sm rounded-lg bg-red-500 px-3 text-white hover:bg-red-600">
          Deleted Selected
        </button>
      </div>
    </div>
  );
}
