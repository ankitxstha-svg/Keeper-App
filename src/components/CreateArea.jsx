import React, { useState } from "react";
import Fab from "@mui/material/Fab";
import Zoom from "@mui/material/Zoom";
import AddIcon from "@mui/icons-material/Add";
import Collapse from "@mui/material/Collapse";
import Fade from "@mui/material/Fade";


function CreateArea({ onAdd }) {
  const [note, setNote] = useState({ title: "", content: "" });
  const [isExpand, setExpand] = useState(false);

  function handleSetNote(event) {
    const { name, value } = event.target;

    setNote((prevNotes) => {
      return { ...prevNotes, [name]: value };
    });
  }

  function submitNote(event) {

    event.preventDefault();
    onAdd(note);
    setNote({
      title: "",
      content: "",
    });

  }

  

  function expand(){
    setExpand(true);
  }

  return (
    <div >
      <form>
        <Collapse in={isExpand}>
          <Fade in={isExpand} timeout={400}>
          <input
          onChange={handleSetNote}
          value={note.title}
          name="title"
          placeholder="Title"
          />
          </Fade>
        </Collapse>
        
        
        <textarea
          onClick={expand}
          onChange={handleSetNote}
          value={note.content}
          name="content"
          placeholder="Take a note..."
          rows={isExpand? 3 : 1}
          sx={{transition: "all 0.25 ease"}}

        />

        <Zoom in={isExpand}>
          <Fab onClick={submitNote}
            sx={{transition: "all 0.3 ease",
              boxShadow: 6,
              "&:hover":{
                transform: "scale(1.1)",
                boxShadow: 12,
              },
            }}
          ><AddIcon/></Fab>
        </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;
