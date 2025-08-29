function printhello(){
   window.alert("Hello");
}


export default function Button(){
    return(
    <div>
    {/* <button onClick={printhello}>Click Me</button>
     */}
     {/* <p onMouseOver={printhello}>hello</p> */}
     <button onDoubleClick={printhello}>clickme</button>
    </div>
    );
}