export const fetchData = async (URL) =>{
  
  try{
    const result = await fetch(URL)
    if(!result.ok){
      throw new Error(`Response status: ${response.status}`)
    }

    const data  = await result.json()
    return data
  } catch(error){
    console.error(error.message)
  }
}