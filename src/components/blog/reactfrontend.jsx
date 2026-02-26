import React from "react";
import { IoMdCheckmark } from "react-icons/io";

function Reactfrontend() {
  return (
    <div className="notes">
    <div className="container">
      <div className="Integrate">
        <h2>Integrate MagicBell into your React frontend</h2>
        <p>
          Leo vel fringilla est ullamcorper. Cursus risus at ultrices mi tempus
          imperdiet nulla. Bibendum arcu vitae<br/> elementum curabitur. Eget nunc
          scelerisque viverra mauris. Sed augue lacus viverra vitae congue eu
          consequat.<br/> Vitae nunc sed velit dignissim sodales ut eu sem integer.
          Nec ultrices dui sapien eget mi. Est pellentesque elit<br/> ullamcorper
          dignissim cras tincidunt lobortis feugiat.
        </p>
      </div>
      <div className="likes">
        <IoMdCheckmark />
        <p> Your child’s interests, likes, dislikes</p>
      </div>
       <div className="likes">
        <IoMdCheckmark />
        <p> Their routines- patterns of eating, sleeping, toileting</p>
      </div>
       <div className="likes">
        <IoMdCheckmark />
        <p>  Your child’s current wellbeing</p>
      </div>
       <div className="likes">
        <IoMdCheckmark />
        <p>Any major events taking place at home.</p>
      </div>
      <div className="likes-1">
        <h5>Commodo sed egestas egestas fringilla phasellus faucibus scelerisque eleifend. Mollis aliquam<br/>
ut porttitor leo a diam. At ultrices mi tempus imperdiet nulla.</h5>
      </div>
    </div>
    </div>
  );
}

export default Reactfrontend;
