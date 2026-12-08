async function request(path){
    const res = await fetch(path)
    if(!res.ok){
       const body = await res.json().catch(()=>({}))       
        throw new Error(body.error || `Request failed (${res.status})`)
    }
    return res.json()

}
export const getHorses = (query = '') =>request(`/api/horses${query}`)
export const getHorse = (id) => request(`/api/horses/${id}`)