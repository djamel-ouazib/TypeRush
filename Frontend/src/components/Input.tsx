import Cursor from "./Cursor"


interface PropsText{
    text:String
}
function Input({text}:PropsText){
   
    return(
        <div className="w-[90%] h-[80px] px-10 py-1 shadow-2xl border-2 border-gray-100 m-auto mb-15  rounded-2xl  flex items-center inline-block relative"   style={{ fontFamily: '"Varela Round", sans-serif' }}>
            
           <div className="text-xl font-semibold leading-16 tracking-wider"><Cursor/>  {text}</div>
          
        </div>
    )
}

export default Input