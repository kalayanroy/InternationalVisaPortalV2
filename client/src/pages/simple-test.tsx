export default function SimpleTest() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Simple Test Page</h1>
      <p>If you can see this text, React is rendering correctly.</p>
      <button 
        onClick={() => {
          alert('JavaScript is working!');
          console.log('Button clicked - check browser console');
        }}
        style={{ 
          padding: '10px 20px', 
          backgroundColor: '#007bff', 
          color: 'white', 
          border: 'none', 
          cursor: 'pointer' 
        }}
      >
        Test Click
      </button>
    </div>
  );
}