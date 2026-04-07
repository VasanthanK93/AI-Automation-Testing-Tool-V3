import axios from "axios"

const API = axios.create({
 baseURL: "http://localhost:5000/api"
})

export const uploadAC = (formData) =>
 API.post("/upload-ac", formData)

export const runTests = () =>
 API.post("/execute-tests")

export const getResults = () =>
 API.get("/results")