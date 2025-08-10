import React from 'react'

interface Props{
    query:string,
    setQuery:(value:string)=>void
}


const SearchBar:React.FC<Props> = ({query,setQuery}) => {
  
  const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
  setQuery(e.target.value)
}


    return (
    <div>
      <input type='text' className='w-full px-4 py-2 border rounded-md shadow-sm'
       value={query} onChange={handleChange} placeholder='How are you feeling today? (eg. Happy,Sad,Joyful) '/>
    </div>
  )
}

export default SearchBar
