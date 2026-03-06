export async function login({username, password}){
    const response = await fetch('https://dummyjson.com/auth/login', {method: "POST", body: JSON.stringify({username, password}), headers: { 'Content-Type': 'application/json' },});
    const data = response.json();
    return data

}


