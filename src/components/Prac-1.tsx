import cardData, { type TCard } from "@/data/cardData";
import Card from "./prac-1/Card";
import "@/styles/prac-1.css";
export default function Prac1() {
  return (
    <div className="card-container">
      {cardData.map((card: TCard, index) => (
        <Card key={index} {...card} />
      ))}
    </div>
  );
}
