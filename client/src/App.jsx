import "./App.css";
import { useMutation, useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import { useState } from "react";

const GET_USERS = gql`
  query {
    getUsers {
      id
      name
      age
      isMarried
    }
  }
`;

const GET_USER_BY_ID = gql`
  query getUser($id: ID!) {
    getUserById(id: $id) {
      id
      name
      age
      isMarried
    }
  }
`;

const CREATE_USER = gql`
  mutation createUser($name: String!, $age: Int!, $isMarried: Boolean!) {
    createUser(name: $name, age: $age, isMarried: $isMarried) {
      id
      name
      age
      isMarried
    }
  }
`;

function App() {
  const { loading, error, data } = useQuery(GET_USERS);
  const {
    loading: userLoading,
    error: userError,
    data: userData,
  } = useQuery(GET_USER_BY_ID, {
    variables: { id: 2 },
  });
  const [newUser, setNewUser] = useState({
    name: "",
    age: 0,
    isMarried: false,
  });
  const [
    createUser,
    { loading: mutationLoading, error: mutationError, data: mutationData },
  ] = useMutation(CREATE_USER, {
    variables: {
      name: newUser.name,
      age: newUser.age,
      isMarried: newUser.isMarried,
    },
  });
  console.log(data);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error :( {error.message}</p>;
  if (userLoading) return <p>Loading user...</p>;
  if (userError) return <p>Error loading user: {userError.message}</p>;

  const handleSubmit = () => {
    // e.preventDefault();
    createUser();
    console.log("New User:", newUser);
    setNewUser({
      name: "",
      age: 0,
      isMarried: false,
    });
    // Reload the page to see the new user in the list
    window.location.reload();
  };
  if (mutationLoading) return <p>Creating user...</p>;
  if (mutationError) return <p>Error creating user: {mutationError.message}</p>;
  if (mutationData) {
    console.log("User created:", mutationData.createUser);
  }

  return (
    <>
      <h1>GraphQL App</h1>
      <h2>Create User</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Age"
          value={newUser.age}
          onChange={(e) =>
            setNewUser({ ...newUser, age: parseInt(e.target.value) })
          }
        />
        <select
          value={newUser.isMarried}
          onChange={(e) =>
            setNewUser({ ...newUser, isMarried: e.target.value === "true" })
          }
        >
          <option value="false">Single</option>
          <option value="true">Married</option>
        </select>
        <button type="submit" disabled={mutationLoading}>
          Create User
        </button>
      </form>
      <h1>Users</h1>
      <ul>
        {data.getUsers.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age} - {user.isMarried ? "Married" : "Single"}
          </li>
        ))}
      </ul>

      <h2>User with ID 2</h2>
      <p>
        {userData.getUserById.name} - {userData.getUserById.age} -{" "}
        {userData.getUserById.isMarried ? "Married" : "Single"}
      </p>
    </>
  );
}

export default App;
