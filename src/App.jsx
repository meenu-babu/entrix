import { useEffect, useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import axios from 'axios'

function App() {
  const [tvshow, setTvshow] = useState([])
  const [query,setQuery]=useState('')
const handleSearch=(e)=>{
  e.preventDefault()
  axios.get(`https://api.tvmaze.com/search/shows?q=${query}`)
  .then((res)=>{
    // console.log(res)
    
    // response.forEach(
    //   ele=>{
    //     setTvshow(ele.show)
    //   }
    // )
    setTvshow(res.data.map((item)=>item.show))
   
     console.log(res.data)
    // console.log(res.data[0].show.name)
  })
  .catch((err)=>console.log("Error in fetching data",err))
}
  


  return (
    <>
<form onSubmit={handleSearch}>
      <div className="mb-3">
        <label htmlFor="searchdata" className="form-label">Search for your show</label>
        <input type="text" className="form-control" id="searchdata" name='search' value={query} onChange={(e)=>setQuery(e.target.value)}/>

      </div>


      <button type="submit" className="btn btn-primary">Submit</button>
    </form>

<div>
   <table className="table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Type</th>
              <th scope="col">Language</th>
              <th scope="col">Official Site</th>
            </tr>
          </thead>
          <tbody>
            {tvshow.map((ele, index) => (
              <tr key={index}>
                <td>{ele.name}</td>
                <td>{ele.type}</td>
                <td>{ele.language}</td>
                <td>
                  {ele.officialSite ? (
                    <a
                      href={ele.officialSite}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Link
                    </a>
                  ) : (
                    "N/A"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
</div>
    </>
    
   


  )
}

export default App
