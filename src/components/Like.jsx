import React, { useState } from 'react'

function Like() {
  const [liked, setliked] = useState(false);
  function handleClick(){
    setliked(!liked);
  }
  return (
    <div>
      <button onClick={handleClick} style={{ fontSize: "50px", cursor: "pointer" }}>
        {liked === true ? '❤️' : '🤍'}
        <br/>
        {liked === true ? "Liked" : "Like"}
      </button>
    </div>
  )
}
export default Like




