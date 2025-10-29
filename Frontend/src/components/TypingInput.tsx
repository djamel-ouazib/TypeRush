import { useEffect, useState } from "react"
import Input from "./Input"
import KeyBoard from "./KeyBoard"
import Timer from "./Timer"
import { generateText } from "../utils/generateText"
let text='....'
function TypingInput(){
  
  const [prompt, setPrompt] = useState<string>("genere moi un text de 20 mots")
//   const [chrono, setChrono] = useState<boolean>(false)
  
useEffect(()=>{
     const handleGenerate=async()=>{
      
     text=await generateText(prompt)
  }
  handleGenerate()
},[])
console.log(text)

  return(
    <div className="mt-30">
      <Input text={text}/>
      
      <div className="grid grid-cols-3 px-2"> 
        <div className="grid-cols-1">
          <Timer />
        </div>
       
        <div className="grid-cols-2">
          <KeyBoard />
        </div>
      </div>
    </div>
  )
}

export default TypingInput
