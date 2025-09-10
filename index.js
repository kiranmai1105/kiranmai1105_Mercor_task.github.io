import React from 'react';
import ReactDOM from 'react-dom';
import App from './app'; // Import your App component

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root') // Assuming you have a div with id 'root' in your public/index.html
);