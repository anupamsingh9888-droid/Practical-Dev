import React, { useState, useEffect } from 'react';

function Fetch() {  
  const [data, setData] = useState([]); 
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        return response.json(); 
      })
      .then((json) => {
        setData(json);
      });
  }, []); 
  return (
    <div style={{ padding: '20px' }}>
      <h1>User List</h1>

      {}
      {data.map((user) => {
        return (
          <div>
            <p><b>Name:</b> {user.name}</p>
            <p><b>Website:</b> {user.website}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Fetch;