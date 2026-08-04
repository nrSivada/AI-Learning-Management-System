import {
  Pencil,
  Trash2,
  CalendarDays,
} from "lucide-react";

const NoteCard = ({ note }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">

      <h2 className="text-xl font-bold">
        {note.title}
      </h2>

      <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm mt-3">
        {note.subject}
      </span>

      <p className="text-gray-500 mt-4 line-clamp-3">
        {note.content}
      </p>

      <div className="flex items-center gap-2 text-gray-400 mt-5">

        <CalendarDays size={16} />

        <span>
          {new Date(note.createdAt).toLocaleDateString()}
        </span>

      </div>

      <div className="flex justify-end gap-3 mt-6">

        <button
          className="bg-yellow-100 p-2 rounded-lg hover:bg-yellow-200"
        >
          <Pencil
            size={18}
            className="text-yellow-600"
          />
        </button>

        <button
          className="bg-red-100 p-2 rounded-lg hover:bg-red-200"
        >
          <Trash2
            size={18}
            className="text-red-600"
          />
        </button>

      </div>

    </div>
  );
};

export default NoteCard;