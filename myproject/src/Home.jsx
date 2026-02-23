import React,{useState} from 'react';
import Card from './Card';
import SearchBar from './Searchbar';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState("");
  return (
    <div>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Card searchTerm={searchTerm} />
    </div>
  
  )
}

export default Home