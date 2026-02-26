import React from "react";

function Courcesearch(){
    return(
        <div className="courceseacrh">
             <div className="courceseacrh-1">
            <div className="container">
                <div className="cse-1">
                    <h2>ONLINE <em>COURSES</em> SEARCH</h2>
                    <p>Get more online courses, 4 reasons why you’ll love education</p>
                </div>
                <div className="cse-3">
                <div className="cse-2">
                    <input type="search" id="ses" placeholder="Your Courses Name"/>
                </div>
                <div className="cse-4">
                    <a href="#">Search Course</a>
                </div>
                </div>
            </div>
            </div>
        </div>
    )

}

export default Courcesearch;


// import React, { useEffect, useState } from "react";

// function Courcesearch() {
//   const [users, setUsers] = useState([]); // Step 1: Data store karne ke liye

//   useEffect(() => {
//     // Step 2: API se data fetch karo
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json()) // Response ko JSON me convert karo
//       .then((data) => setUsers(data));     // Step 3: Data ko state me store karo
//   }, []);

//   return (
//     <div>
//       <h2>User List</h2>
//       <ul>
//         {users.map((user) => (
//           <li key={user.id}>
//             {user.name} - {user.email}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Courcesearch;
