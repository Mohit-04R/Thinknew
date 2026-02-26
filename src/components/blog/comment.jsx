import React from "react";

function Comment() {
  return (
    <div className="comment">
      <div className="container">
        <div className="comment-1">
          <h2>02 Comments</h2>
        </div>
        <div className="comment-2">
          <div className="comment-3">
            <img src="./images/comment.png"></img>
          </div>
          <div className="efficitur">
          <div className="comment-3">
            <h4>Leslie Alexander</h4>
          </div>
          <div className="February">
            <div className="February-2">
              <h5>February 10, 2024 at 2:37 pm</h5>
            </div>
            <div className="February-3">
              <a href="#">Reply</a>
            </div>
          </div>
          <div className="quaed">
            <p>
              Neque porro est qui dolorem ipsum quia quaed inventor veritatis et
              quasi architecto var sed efficitur
              <br /> turpis gilla sed sit amet finibus eros. Lorem Ipsum is
              simply dummy
            </p>
          </div>
          </div>
        </div>
        {/* 2nd */}
        <div className="comment-4">
          <div className="comment-3">
            <img src="./images/comment-2.png"></img>
          </div>
          <div className="efficitur">
          <div className="comment-3">
            <h4>Ralph Edwards</h4>
          </div>
          <div className="February">
            <div className="February-2">
              <h5>February 10, 2024 at 2:37 pm</h5>
            </div>
            <div className="February-3">
              <a href="#">Reply</a>
            </div>
          </div>
          <div className="quaed">
            <p>
              Neque porro est qui dolorem ipsum quia quaed inventor veritatis et
              quasi architecto var sed efficitur
              <br /> turpis gilla sed sit amet finibus eros. Lorem Ipsum is
              simply dummy
            </p>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Comment;
