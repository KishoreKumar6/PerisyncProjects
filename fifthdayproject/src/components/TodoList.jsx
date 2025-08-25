import { FaPlus } from "react-icons/fa";
import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  toggleImportant,
  deleteTodo,
  editTodo,
}) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Task Table Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm">
        {/* Header Row */}
        <div className="grid grid-cols-[1fr_180px_140px_60px] items-center px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-gray-600 border-b border-gray-200">
          <span className="truncate text-left ml-7">Title</span>
          <span className="truncate ml-6">Due Date</span>
          <span className="text-right truncate">Importance</span>
          <span className="text-right">Actions</span>
        </div>

        {/* Task Rows */}
        <div className="divide-y divide-gray-200">
          {todos.length === 0 ? (
            <div className="px-4 py-6 sm:px-6 text-gray-500 text-sm text-center">
              No tasks found.
            </div>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                toggleImportant={toggleImportant}
                deleteTodo={deleteTodo}
                editTodo={editTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
