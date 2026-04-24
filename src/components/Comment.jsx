"use client"
import React, { use } from 'react';



const Comment = ({ commentPromise }) => {
    const comments = use(commentPromise);
    console.log(comments)
    return (
        <div>
            <h2 className='text-5xl'>Comments: {comments.length}</h2>
        </div>
    );
};

export default Comment;