import React, { useState, useEffect } from "react";
import axios from "axios";

const Feed = () => {

    const [posts, setPosts] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:3000/create-post")
            .then((res) => {

                console.log(res.data.posts);

                setPosts(res.data.posts);

            })
            .catch((error) => {

                console.error(
                    "Error fetching posts:",
                    error
                );

            });

    }, []);

    return (

        <section className="feed-section">

            <h1>Feed</h1>

            {
                posts.map((post) => (

                    <div
                        key={post._id}
                        className="post"
                    >

                        <img
                            src={post.Image}
                            alt={post.Caption}
                            width="300"
                        />

                        <p>{post.Caption}</p>

                    </div>
                ))
            }

        </section>
    );
};

export default Feed;