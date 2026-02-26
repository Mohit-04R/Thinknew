import React from "react";


function Bestonlinecource() {
  return (
    <div className="education-section">
      <div className="education-left">
        <h3>The Best Online Courses</h3>
        <h1>Feed Curious Minds</h1>
        <p>
          Snappy High Performance Best courses behavior change and accelerates education
          results The High Performance Selling™ solution addresses the tougher and more
          competitive course environment created by customers demanding more value, speed
          and control of the process.
        </p>

        <div className="feature-box">
          <h4>📘 Learning app featuring</h4>
          <p>
            Applying a client-focused approach to develop and expand client relationships,
            leverage internal resources, and increase your sales results High Performance
            Selling™ Skills Diagnostic
          </p>
        </div>

        <div className="feature-box">
          <h4>🎓 Featuring educational book</h4>
          <p>
            Applying a client-focused approach to develop and expand client relationships,
            leverage internal resources, and increase your sales results High Performance
            Selling™ Skills Diagnostic
          </p>
        </div>

        <div className="free-course-box">
          <h2>2 week Free Course</h2>
          <p>You can put any important content here. We possess within us two minds.</p>
          <a href="#">Free Courses ➜</a>
        </div>
      </div>

      <div className="education-form">
        <h2>Request for a free Education Class</h2>
        <form>
          <label>Your full name</label>
          <input type="text" placeholder="Type name" />

          <label>Your email address</label>
          <input type="email" placeholder="Type email" />

          <label>What discuss topic</label>
          <select>
            <option>Education Advice</option>
            <option>Career Growth</option>
            <option>Learning Path</option>
          </select>

          <label>Short your personal message</label>
          <textarea placeholder="Type email" rows="4"></textarea>

          <button type="submit">Get request</button>
        </form>
      </div>
    </div>
  );
}

export default Bestonlinecource;
