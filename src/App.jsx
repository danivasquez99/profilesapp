import React, { useEffect, useState } from 'react'
import { Amplify } from 'aws-amplify'
import { generateClient } from 'aws-amplify/data'
import '@aws-amplify/ui-react/styles.css'
import { useAuthenticator } from '@aws-amplify/ui-react'
import outputs from '../amplify_outputs.json'

Amplify.configure(outputs)
const client = generateClient()

function App() {
  const [userProfiles, setUserProfiles] = useState([])
  const { signOut, user } = useAuthenticator()

  useEffect(() => {
    fetchProfiles()
  }, [])

  async function fetchProfiles() {
    try {
      const response = await client.models.UserProfile.list()
      setUserProfiles(response.data)
    } catch (error) {
      console.error('Error fetching profiles:', error)
    }
  }

  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>¡Hola, {user?.signInDetails?.loginId}!</h1>
      <p>Tu infraestructura Serverless en AWS está funcionando perfectamente.</p>
      
      <div style={{ margin: '2rem 0' }}>
        <h3>Perfiles de Usuario Registrados:</h3>
        {userProfiles.length === 0 ? (
          <p>Cargando datos desde DynamoDB...</p>
        ) : (
          <ul>
            {userProfiles.map((profile) => (
              <li key={profile.id}>{profile.email}</li>
            ))}
          </ul>
        )}
      </div>

      <button onClick={signOut} style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
        Cerrar Sesión
      </button>
    </main>
  )
}

export default App