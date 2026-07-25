"use server"
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const addContactInfo = async(userData)=>{
    const res = await fetch(`${baseUrl}/api/user/contact-info`,{
        method:"POST",
        headers:{
            'content-type': "application/json"
        },
        body:JSON.stringify(userData)
    });

    return res.json()
}