import React from "react";

function Note({ id, title, content, onDelete }) {
  function deleteNote() {
    onDelete(id);
  }

  return (
    <div className="note">
      <p>{id}</p>
      <h1>{title}</h1>
      <p>{content}</p>
      <button
        onClick={() => {
          deleteNote(id);
        }}
      >
        DELETE
      </button>
    </div>
  );
}

export default Note;
