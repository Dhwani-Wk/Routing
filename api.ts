export const getProducts = async () => {
    const res = await fetch('https://api.escuelajs.co/api/v1/products?offset=0&limit=30')
    const products = await res.json()
    return products
}


export const getProductDetails = async (id: any) => {
    const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
    const product = await res.json()
    return product
}


export const getRelatedProducts = async (id: any) => {
    const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}/related`)
    const products = await res.json()
    return products
}

export const getProfile = async () => {
    const tokenString = localStorage.getItem("token");
    const token = tokenString ? JSON.parse(tokenString) : null;

    const res = await fetch(`https://api.escuelajs.co/api/v1/auth/profile`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    const profile = await res.json()
    return profile;
}