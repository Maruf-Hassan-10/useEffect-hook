import React, { useEffect, useState } from 'react'

const FetchDataExample = () => {

    const [data, setData] = useState([])
    
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(result => result.json())
        .then((data) => {
            // console.log(data);
            setData(data)
        })
    },[]) // once after the first rendet

    console.log("Data form states:", data);


  return (
    <div>
        <h1 className='text-2xl font-bold mb-6 text-blue-600'>Data Fetching Form JsonPlaceholder</h1>

        {/* <ul>
            {
                data.map((post, index) => (
                    <li key={index}>{post.id}. {post.title}</li>
                ))
            }
        </ul> */}

        <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
            {
                data.map((post, index) => (
                    <div key={index} className='shadow-md hover:shadow-lg p-4 border border-gray-200 rounded-md  hover:-translate-y-2 transition'>
                        <h2 className='text-xl font-semibold mb-2 text-green-600'>{post.id}. {post.title}</h2>
                        <p className='text-gray-600'>{post.body}</p>
                    </div>
                ))
            }
        </div>


    </div>
  )
}

export default FetchDataExample