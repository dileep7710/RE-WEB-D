import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Feed = () => {


    const [posts, setPosts] = useState([
      {
        _id:"1",
        image: 
        "https://static.vecteezy.com/system/resources/thumbnails/020/451/190/small_2x/beautiful-image-of-lake-braies-in-trentino-alto-adige-in-the-unesco-heritage-dolomites-a-morning-in-the-summer-of-2018-free-photo.jpg",
        caption: "Beautiful scenery",
      }
    ])

    useEffect(() =>{

      axios.get("http://localhost:3000/posts")
      .then((res)=> {
        setPosts(res.data.posts);
      })
    }, [])

  return (
    <section className='feed-section'>
        
  {

    posts.length > 0 ? (
      posts.map( ( post ) =>(
        <div key={post._id} className='post-card'>
          <img src={post.image} alt={post.caption} />
        </div>
      ))

    ): (
      <h1>No posts available</h1>
    )
  }
    </section>
  )
}

export default Feed
