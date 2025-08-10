import React from 'react'
import { fetchGifs } from '@/lib/Giphy'

interface Props{
    query:string,
}

const GifGrid:React.FC<Props> = ({query}) => {
    const [gif,setGif]=React.useState<any[]>([])
    const [loading,setLoading]=React.useState(false)

    React.useEffect(()=>{
         const getGifs=async ()=>{
            try{
                setLoading(true)
                const res=await fetchGifs(query)
                setGif(res)
                console.log(res)
            }
            catch(err){
                console.log("Error Fetching GIFS",err)
            }
            finally{
                setLoading(false)
            }
         }
         getGifs()
    },[query])

    if(loading) return <p>Loading GIFS...</p>
  return (
    <div className='grid grid-cols-2 md:grid-cols-4'>
      {
        gif.map((g)=>(
            <img className='rounded shadow ' key={g.id} src={g.images.fixed_height.url} alt={g.title}/>

        ))
      }
    </div>
  )
}

export default GifGrid
