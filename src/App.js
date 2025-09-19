import React,{useEffect, useState} from 'react'
import UserCard from "./components/UserCard"
import './App.css'
const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching users:", error);
        setLoading(false);
      });
  }, []);

  const handleUpdate = (id, updatedValues) => {
    setUsers(users.map(user =>
      user.id === id ? { ...user, ...updatedValues } : user
    ));
  };

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  if (loading) {
    return <div class="spinner">
  <div class="bounce1"></div>
  <div class="bounce2"></div>
  <div class="bounce3"></div>
</div>;
  }

  return (
    <div className="app-container">
      <div className="users-list">
        {users.map(user => (
          <div className="user-wrapper" key={user.id}>
            <UserCard user={user} onUpdate={handleUpdate} onDelete={handleDelete} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;