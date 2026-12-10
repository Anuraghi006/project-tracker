import axiosInstance from '../api/axiosInstance'

// Register
export const registerAPI = async (reqBody) => {
    return await axiosInstance.post('/api/register', reqBody)
}

// Login
export const loginAPI = async (reqBody) => {
    return await axiosInstance.post('/api/login', reqBody)
}

// add
export const addProjectAPI = async (reqBody) => {
    return await axiosInstance.post('/api/add-project', reqBody)
}

// view
export const viewProjectsAPI = async () => {
    return await axiosInstance.get('/api/view')
}