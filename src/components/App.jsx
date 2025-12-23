import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [notesList, setNotesList] = useState([]);

  function handleSetNotesList(newNote) {
    setNotesList((prevNotesList) => {
      return [...prevNotesList, newNote];
    });
  }

  function deleteNote(id) {
    setNotesList((prevList) =>
      prevList.filter((notes, index) => {
        return index !== id;
      })
    );
  }

  return (
    <div>
      <Header />
      <CreateArea onAdd={handleSetNotesList} />

      {notesList.map((notes, index) => {
        return (
          <Note
            key={index}
            id={index}
            title={notes.title}
            content={notes.content}
            onDelete={deleteNote}
          />
        );
      })}
      <Footer />
    </div>
  );
}

export default App;
