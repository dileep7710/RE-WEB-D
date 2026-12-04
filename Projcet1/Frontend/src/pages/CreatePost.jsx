import React from 'react';
import axios from "axios";
import {useNavigate} from "react-router-dom"

const CreatePost = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)

    axios.post("http://localhost:3000/create-post", formData)
    .then((res)=> {
      navigate("/feed");
    })
    .catch((err) =>
      console.error(err));

  };
  return (
    <section className='create-post-section'>
        <h1>Create post</h1>

        <form onSubmit={handleSubmit}>
            <input type="file" name="image" accept='image/*'>
            </input>
            <input type='text' name='caption' placeholder='Enter caption' required>
            </input>
            <button type='submit'>Submit</button>
        </form>

    </section>
  )
}

export default CreatePost
