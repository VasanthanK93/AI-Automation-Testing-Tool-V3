import { Card, CardContent } from "@mui/material"
import { uploadAC } from "../services/api"

export default function UploadAC({ setTests, setResults }) {

 const handleUpload = async (e) => {

  const formData = new FormData()
  formData.append("file", e.target.files[0])

  const res = await uploadAC(formData)

  console.log("Backend Response:", res.data)

  setTests(res.data.tests || [])
  setResults(res.data.results || [])

 }

 return (

  <Card>
   <CardContent>

    <h3>Upload Acceptance Criteria</h3>

    <input
     type="file"
     accept=".docx"
     onChange={handleUpload}
    />

   </CardContent>
  </Card>

 )

}