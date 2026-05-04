import { useState } from 'react';
import './App.css';

function App() {
  const [topic, setTopic] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');

  const handleGenerate = async() => {
    try {
      const response = await fetch('http://127.0.0.1:8000/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();
      setGeneratedContent(data.content);
    } catch (error) {
      console.error('Error generating content:', error);
    }
  }

  return (
    <div className='App'>
      <h2 className='App-header'>AI Content Generator</h2>
      <p style={{fontSize: '20px'}}>Generate content using AI technology.</p>

      <div >
        <input
          type="text"
          placeholder="Enter your topic here"
          style={{ padding: '10px', width: '300px', margin: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
          name='text'
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <button style={{ margin: '10px', padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }} onClick={handleGenerate}>
          Generate
        </button>
      </div>

      <p
        style={{fontSize: '15px', background: '#f8f9fa', padding: '10px', border: '1px solid #ccc', margin: '10px auto', width: '70%'  }}
      >
        Generated Content:
        <br />
        <p dangerouslySetInnerHTML={{ __html: generatedContent }}></p>
      </p>
    </div>
  )
}

export default App;
