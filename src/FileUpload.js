import { useState } from "react";
import {supabase} from "./supabaseClient";


const Fileupload=()=>{
  
const [file,setFile]=useState(null);
const Upload=async(e)=>{
e.preventDefault();
try{
  if (!file)
  {
    alert("Please select a file");
    return;
  }
  if(file.size>(5*1024*1024))
  {
    alert("file size is too large");
    return;
  }
const {data,error}= await supabase.storage
.from("bucks")
.upload(file.name,file);
console.log(data);
if (error) throw error;
else if (data.path===file.name) 
  {
    const {data:urlData}=supabase.storage
    .from("bucks")
    .getPublicUrl(file.name);
    console.log(urlData.publicUrl);
    alert("file uploaded successfully!!");
    let Ulr=urlData.publicUrl;
    document.getElementById("copy").value=Ulr;
     
  }
}
catch (error)
{
  alert(error);
}
}
const Copy=(e)=>{
  e.preventDefault();
  try{
    let val=document.getElementById("copy").value;
      navigator.clipboard.writeText(val);
      alert("Copied to clipboard!");
  }
  catch(err)
  {
    alert(err);
  }

}
return(
<div id="mu">
  <center>
  <div id="upload">
<form>
  <input type="file" required onChange={(e)=>setFile(e.target.files[0])} id="up"/>
  <br/>
  <button onClick={Upload}>Upload</button>
  <br/>
</form>
  <input type="text" readOnly placeholder="copy me " id="copy"/>
  <button onClick={Copy}><i class="fa-solid fa-copy" style={{color:"#9a9da2"}}></i></button>
</div>
</center>
</div>
)
}
export default Fileupload;