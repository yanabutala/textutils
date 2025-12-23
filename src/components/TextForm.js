import React, {useState} from "react";


export default function TextForm(props){
    const handleUpClick = ()=> {
        //console.log("Uppercase was clicked" + text);
        let newText = text.toUpperCase();
        setText(newText)
    }
    const handleLoClick = ()=> {
        //console.log("Uppercase was clicked" + text);
        let newText = text.toLowerCase();
        setText(newText)
    }
     const handleClearClick = ()=> {
        //console.log("Uppercase was clicked" + text);
        let newText = '';
        setText(newText)
    }
    const handleOnChange = (event)=>{
        console.log("On Change");
        setText(event.target.value)
    };

    const [text, setText] = useState('');


    return(
        <>
    <div className="container" style={{color: props.mode==='dark'?'white':'#042743'}} >
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <label htmlFor="myBox" className="form-label" ></label>
        <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark'?'grey':'white', color: props.mode==='dark'?'white':'#042743'} } id="myBox" rows="8"></textarea>
        </div>
        <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to uppercase</button>
        <button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert to lowercase</button>
        <button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear Text</button>
    </div>
    <div className="container my-3" style={{color: props.mode==='dark'?'white':'#042743'}} >
        <h2>Your text summary</h2>
        <p>{text.trim()===""?0:text.trim().split(/\s+/).length} words and {text.length} charecters</p>
        <p>
            {text.trim() === ""? 0: (0.008 * text.trim().split(/\s+/).length).toFixed(2)}{" "} Minutes to read.
        </p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
    </div>
    </>
    )
}