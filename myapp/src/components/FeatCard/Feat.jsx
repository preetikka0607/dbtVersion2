import prog from "./..//..//assets/prog.png";
import badg from "./..//..//assets/badg.png";
import ptg from "./..//..//assets/ptg.png";
import checklist from "./..//..//assets/checklist.png"
import './Feat.css';
import CardComp from "../CardComp/CardComp";
const FeatCard = () => {
    
    return(
        <div className="featWrapper">
           <CardComp prog={prog} CardText="Track your tasks Efficiently"/>
           <CardComp prog={badg} CardText="Earn Badges on reaching target "/>
           <CardComp prog={ptg} CardText="Track your Points on daily basis"/>
           <CardComp prog={checklist} CardText="Checklist your tasks and habits"/>
        </div>
    )
}

export default FeatCard;