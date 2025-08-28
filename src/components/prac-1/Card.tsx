import CardTag from "./CardTag";
import type { TCard } from "@/data/cardData";

export default function Card(props: TCard) {
  return (
    !props.archived && (
      <div className="card">
        <img className="card-image" src={props.imageUrl} alt="" />
        <div className="card-content">
          <h3 className="card-title">{props.title}</h3>
          <span className="card-description">{props.description}</span>
          <p className="card-date">{props.date}</p>
          <div className="card-tags">
            {props.tags.map((tag, index) => (
              <CardTag key={index} tag={tag} />
            ))}
          </div>
        </div>
      </div>
    )
  );
}
