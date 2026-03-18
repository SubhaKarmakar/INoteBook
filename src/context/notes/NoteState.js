import React, {useState} from "react";
import noteContext from './noteContext'

const NoteState=(props)=>{
    const host="http://localhost:5000"
    const notesInitial=[]
    const[notes, setNotes]=useState(notesInitial)
    //Get All Notes
    const getNotes=async ()=>{
        //API Call
        const response = await fetch(`${host}/api/notes/fetchallnotes`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "auth-token": localStorage.getItem('token')
            //"auth-token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjkzZDZmNjNhZWZjNmZlNTE0NGQ2ZmQzIn0sImlhdCI6MTc2NTcxNzM2Nn0.DlHHyyR4GHMFNmgvljp2vA-GOWECt7HevODIE-ZVoT4"
            
          }
          
          }); 
        const json=await response.json();
        console.log(json);
        setNotes(json)
      }
    //Add Notes
    
      const addNote=async (title, description, tag)=>{
        //API Call
        const response = await fetch(`${host}/api/notes/addnote`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "auth-token":localStorage.getItem('token')
          },
          body: JSON.stringify({ title, description, tag }),
          }); 

          const note=await response.json();
          setNotes(notes.concat(note));
           {/*console.log(json);

        console.log("Adding a new note");
        const note=json;
       {
        "_id": "693ec653bf97ec02f038cc9a1",
        //"_id":Date.now().toString(),
        "user": "693d6f63aefc6fe5144d6fd3",
        "title": title,
        "description": description,
        "tag": tag,
        "date": "2025-12-14T14:14:43.466Z",
        //"date":new Date().toISOString(),
        "__v": 0
        };*/}
        
        //setNotes([...notes, note]);
      }
    
    //Edit Notes
    const editNote=async (id, title, description, tag)=>{
      //API Call
      const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "auth-token":localStorage.getItem('token')
          },
          body: JSON.stringify({ title, description, tag }),
          }); 
        const json= await response.json(); 
        console.log(json);

      let newNotes=JSON.parse(JSON.stringify(notes));
      //Logic to edit/update in the client side
      for(let index=0; index<newNotes.length; index++){
        const element=newNotes[index];
        if(element._id===id){
          newNotes[index].title=title;
          newNotes[index].description=description;
          newNotes[index].tag=tag;
          break;
        }
      }
      console.log(id, notes);
      setNotes(newNotes);
    }

    //Delete Notes
    const deleteNote=async (id)=>{
      //API Call
      const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "auth-token": localStorage.getItem('token')
          }
          }); 

      const json= await response.json(); 
      console.log(json);

      console.log("Deleting the note with id"+id);
      const newNotes=notes.filter((note)=>{return note._id!==id})
      setNotes(newNotes);
    }

    {/*const s1={
        "name":"Subha",
        "class":"5c"
    }

    const[state, setState]=useState(s1);
    const update=()=>{
        setTimeout(()=>{
            setState({
                "name":"Ganesha",
                "class":"10b"
            })
        }, 1000);
    }*/}
    return(
        <noteContext.Provider value={{notes, addNote, editNote, deleteNote, getNotes}}>
        {/*<noteContext.Provider value={{state, update}}>*/}  
        {/*Here value of state is state and the value of update is update*/}
        {props.children}
        </noteContext.Provider>
    )
}

export default NoteState;

