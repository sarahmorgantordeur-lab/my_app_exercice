import { useState, useEffect } from 'react'

const ListUser = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Simuler le chargement des utilisateurs
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        // Remplacer par votre API réelle
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!response.ok) {
          throw new Error('Erreur lors du chargement des utilisateurs')
        }
        console.log(response)
        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  if (loading) {
    return (
      <div className="list-user-container">
        <p>Chargement des utilisateurs...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="list-user-container">
        <p className="error">Erreur : {error}</p>
      </div>
    )
  }

  return (
    <div className="list-user-container">
      <h1>Liste des Utilisateurs</h1>
      <div className="user-count">
        <p>{users.length} utilisateur{users.length > 1 ? 's' : ''}</p>
      </div>
      <div className="user-list">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-header">
              <h3>{user.name}</h3>
              <span className="username">@{user.username}</span>
            </div>
            <div className="user-details">
              <p>📧 {user.email}</p>
              <p>📱 {user.phone}</p>
              <p>🌐 {user.website}</p>
              <p>🏢 {user.company?.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ListUser
