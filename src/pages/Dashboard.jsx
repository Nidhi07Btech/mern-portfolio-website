import { useState,useEffect } from "react";

function Dashboard(){

  const [projects,setProjects] = useState([]);
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");

  const token = localStorage.getItem("token");


  const fetchProjects = async () => {

    const res = await fetch("http://localhost:5000/api/projects");

    const data = await res.json();

    setProjects(data);

  }


  useEffect(()=>{
    fetchProjects();
  },[])


  const addProject = async (e) => {

    e.preventDefault();

    await fetch("http://localhost:5000/api/projects",{

      method:"POST",

      headers:{
        "Content-Type":"application/json",
        "Authorization":token
      },

      body:JSON.stringify({
        title,
        description
      })

    });

    setTitle("");
    setDescription("");

    fetchProjects();

  }


  const deleteProject = async(id)=>{

    await fetch(`http://localhost:5000/api/projects/${id}`,{

      method:"DELETE",

      headers:{
        "Authorization":token
      }

    });

    fetchProjects();

  }


  return(

    <div style={{padding:"40px"}}>

      <h1>Admin Dashboard</h1>

      <form onSubmit={addProject}>

        <input
        placeholder="Project Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        required
        />

        <br/><br/>

        <textarea
        placeholder="Project Description"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
        required
        />

        <br/><br/>

        <button>Add Project</button>

      </form>

      <hr/>

      <h2>Projects</h2>

      {projects.map(project=>(

        <div key={project._id} style={{border:"1px solid #ccc",padding:"10px",margin:"10px 0"}}>

          <h3>{project.title}</h3>

          <p>{project.description}</p>

          <button onClick={()=>deleteProject(project._id)}>
            Delete
          </button>

        </div>

      ))}

    </div>

  )

}

export default Dashboard;