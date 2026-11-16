import { useState } from "react";
function rating (){
const [rating, setrating] =useState(0)

const messges ={
    1:"we'll work harder for you",
    2:"thank you for your honesty",
    3:" glad you engoyed it ",
    4:"wonderful,see you next time",
    5:"thank you,your rated us 5/5"
}

return(
    <section id="reting" className="rating-section">
<h2 className="section-title">rate your experience</h2>
<div className="stars">
{[1,2,3,4,5].map((star)=>(
    <span
    key={star}
    className={star<= rating ? 'star active' :'star'}
    onClick={()=> setrating(star)} >★ </span>

))}

</div>
{rating > 0 && <p className='rating-msg'>{messges[rating]}</p>}


    </section>
)
}
export default rating ;