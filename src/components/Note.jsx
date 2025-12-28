import React from "react";
import DeleteIcon from '@mui/icons-material/Delete';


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
            <DeleteIcon />
          
        </button>
    </div>
  );
}

export default Note;
