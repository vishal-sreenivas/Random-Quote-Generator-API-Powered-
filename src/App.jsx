import {use, useEffect , useState} from "react";

function App() {
  const [qoute, setQoute] = useState("");
  const [author , setAuthor] = useState("");

  async function fetchQoute() {

    try{
    const response = await fetch("https://api.quotable.io/random");
    const data = await response.json();

    setQoute(data.content);
    setAuthor(data.author);
  } catch (error) {
    setQoute( "An error occurred while fetching the quote.");
    setAuthor("");
  }
  }
    useEffect(() => {
    fetchQoute();
  },[]);

  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#2563eb',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',   
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
  };

  const cardStyle = {
    backgroundColor: '#c01a1aff',
    borderRadius: '14px',
    width: '400px',
    padding: '30px',
    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.15)',
    textAlign: 'center',
    boxradius: '14px',
  };

  const buttonStyle = {
    marginTop: '20px',
    padding: '10px 20px',
    backgroundColor: '#4f46e5',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
  };   

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{fontFamily: "Arial, sans-serif", fontWeight: "bold" ,color: "#020815ff" }}> Random Quotes </h2>
        <p style={{fontFamily: "italic"}}>{qoute}</p>
        <p style={{ marginTop: "10px", color: "#6b7280" }}>{author}</p>
        <button onClick={fetchQoute} style={buttonStyle}>new quote</button>
      </div>
    </div>
  );
}

export default App; 