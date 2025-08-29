function Formsubmitted(){
window.alert("form submitted sucessfully");
}

export default function Form(){
    return(
            <form>
                <input type="text" placeholder="usename"/>
                <input type="password" placeholder="password"/>
                <button type="submit" onClick={Formsubmitted}> Submit</button>
            </form>
    );
}