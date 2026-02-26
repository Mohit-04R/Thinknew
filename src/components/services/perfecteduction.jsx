import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
function Perfecteducation(){
   return(
    <div className="prewq">
        <div className="container">
            <div className="pew-1">
                <h4>Help Shape the Future of Education in Remakri</h4>
                <h2>Perfect Education Courses</h2>
                <p>New skills and knowledge can spark a lifetime of change. For 60 years, Education Development<br/>
Center (EDC), has designed and delivered programs in education, health</p>
            </div>
            <div className="but-1">
                <div className="butt-2">
                    <a href="#">Get Started< FaArrowRightLong/></a>
                </div>
                <div className="butt-3">
                    <a href="#">Courses< FaArrowRightLong/></a>
                </div>
            </div>
        </div>
    </div>
   )
}

export default Perfecteducation;


// import React, { useState } from 'react';

// function Deeplearing() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     message: ''
//   });

//   const [responseMsg, setResponseMsg] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("http://localhost/project/form.php", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData)
//       });

//       const data = await res.json();
//       setResponseMsg(data.message);
//       setFormData({ name: '', email: '', message: '' });

//     } catch (err) {
//       console.error("Error:", err);
//       setResponseMsg("Submission failed.");
//     }
//   };

//   return (
//     <div style={{ maxWidth: 400, margin: 'auto' }}>
//       <h2>Contact Form</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Your name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <input
//           type="email"
//           name="email"
//           placeholder="Your email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <textarea
//           name="message"
//           placeholder="Your message"
//           value={formData.message}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <button type="submit">Submit</button>
//       </form>

//       <p>{responseMsg}</p>
//     </div>
//   );
// }

// export default Deeplearing;

