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
export const getJockeys = (search = '') =>{
 const q = search ? `?search=${encodeURIComponent(search)}` : '';
 return request(`/api/jockeys${q}`);
};
export const getJockey = (id) => request(`/api/jockeys/${id}`);
export const getSurfaces = () => request('/api/surfaces');
export const getSurface = (id) => request(`/api/surfaces/${id}`); 
export const getRules = () => request(`/api/rules`);