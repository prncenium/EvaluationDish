import axios from 'axios'
 const API_BASE_URL = 'https://dummyjson.com/recipes';
 const apiClient = axios.create({
    baseURL: API_BASE_URL,
});

export const fetchRecipes = ()=>{
    return apiClient.get()
};

export const fetchRecipesById = (id)=>{
    return apiClient.get(` ${id}`);
};