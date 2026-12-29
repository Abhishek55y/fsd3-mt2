import React from 'react';

const STUDENT_NAME = import.meta.env.VITE_STUDENT_NAME || 'Your Full Name';
const ROLL_NUMBER = import.meta.env.VITE_ROLL_NUMBER || 'Your Roll Number';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>Campus Lost and Found Portal &bull; MT2 Practical Exam</span>
        <div className="footer-student">
          <span>Name: {STUDENT_NAME}</span>
          <span className="footer-separator" aria-hidden="true">|</span>
          <span>Roll No: {ROLL_NUMBER}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
