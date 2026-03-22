import { useEffect, useState } from 'react'
import './App.css'
import type { User } from './types'
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import { UserList } from './components/UserList';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data: User[]) => {
        setUsers(data);
      });
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono px-6 py-12">
      <Header />
      <SearchBar value={search} onChange={setSearch} resultCount={filteredUsers.length} />
      <UserList users={filteredUsers} totalCount={users.length} />
    </div>
  );
}

export default App
