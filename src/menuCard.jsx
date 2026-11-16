function menuCard ({ image , name, description ,price }){
    return(
        <div className="menu-card">
<img src={image} alt={name} className="menu-img"/>

<div>
<h3>{name}</h3>
<p>{description}</p>
<span className='price'>{price}</span>
</div>

        </div>
    )
}


export default menuCard ;