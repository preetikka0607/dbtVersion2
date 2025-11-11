import './CardComp.css';
const CardComp = (props) => {
    return(
        <div className="outerBox">
              <div className="innerBox1">
                   <div className="innImgContainer">
                        <img className="innImg" src={props.prog}/>
                   </div>
              </div>
              <div className="innerBox2">
                 <p>{props.CardText}</p>
              </div>
           </div>
    )
}

export default CardComp;