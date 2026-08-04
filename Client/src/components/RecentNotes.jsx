import { Eye, Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";

const RecentNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");

      setNotes(res.data.notes);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 mt-8 shadow">
        Loading Notes...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 mt-8 shadow">

      <div className="flex justify-between mb-6">

        <h2 className="text-xl font-bold">
          Recent Notes
        </h2>

      </div>

      {notes.length === 0 ? (
        <p>No notes found.</p>
      ) : (
        <div className="space-y-4">

          {notes.slice(0, 5).map((note) => (

            <div
              key={note._id}
              className="border rounded-xl p-4 hover:bg-gray-50"
            >
              <h3 className="font-semibold">
                {note.title}
              </h3>

              <p className="text-gray-500 mt-2 line-clamp-2">
                {note.content}
              </p>

              <div className="flex justify-between mt-4">

                <span className="text-sm text-gray-400">
                  {new Date(note.createdAt).toLocaleDateString()}
                </span>

                <div className="flex gap-3">

                  <button>
                    <Eye size={18} />
                  </button>

                  <button>
                    <Pencil size={18} />
                  </button>

                  <button>
                    <Trash2
                      size={18}
                      className="text-red-500"
                    />
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default RecentNotes;