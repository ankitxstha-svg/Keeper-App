import React, { useState } from "react";

function CreateArea({ onAdd }) {
  const [note, setNote] = useState({ title: "", content: "" });

  function handleSetNote(event) {
    const { name, value } = event.target;

    setNote((prevNotes) => {
      return { ...prevNotes, [name]: value };
    });
  }

  function submitNote(event) {
    onAdd(note);
    setNote({
      title: "",
      content: "",
    });

    event.preventDefault();
  }

  return (
    <div>
      <form>
        <input
          onChange={handleSetNote}
          value={note.title}
          name="title"
          placeholder="Title"
        />
        <textarea
          onChange={handleSetNote}
          value={note.content}
          name="content"
          placeholder="Take a note..."
          rows="3"
        />
        <button onClick={submitNote}>Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
