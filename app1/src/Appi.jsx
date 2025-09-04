import { useEffect, useState } from "react"



function Appi() {
  const [personas, setPersonas] = useState([]);

  useEffect(() => {
    fetch('https://randomuser.me/api/?results=10')
      .then(res => res.json())
      .then(data => setPersonas(data.results))
      
  }, []);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px' }}>
      {personas.map(persona => (
        <div  style={{
          border: '1px solid #ccc',
          borderRadius: '10px',
          padding: '15px',
          width: '200px',
          textAlign: 'center',
          boxShadow: '2px 2px 10px rgba(0,0,0,0.1)'
        }}>
          <img src={persona.picture.medium} alt="Foto de perfil" style={{ borderRadius: '50%' }} />
          <h3>{persona.title}{persona.name.first} {persona.name.last}</h3>
          <p>{persona.email}</p>
          <p>{persona.location.country}</p>
        </div>
      ))}
    </div>
  );
}

export default Appi;