import { useEffect, useState } from "react";
import { Search, Plus } from "lucide-react";
import api from "../services/api";
import NoteCard from "../components/NoteCard";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");
      setNotes(res.data.notes);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">


      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          My Notes
        </h1>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >
          <Plus size={20} />
          New Note
        </button>

      </div>


      <div className="relative mb-8">

        <Search
          size={18}
          className="absolute left-4 top-4 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search by title or subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white rounded-xl border pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {filteredNotes.map((note) => (
          <NoteCard
            key={note._id}
            note={note}
          />
        ))}

      </div>

    </div>
  );
};

export default Notes;