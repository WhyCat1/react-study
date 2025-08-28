import Card from "../prac-1/Card";
import type { TCard } from "@/data/cardData";

type CardContainerProps = {
  cards: TCard[];
};
export default function CardContainer({ cards }: CardContainerProps) {
  return (
    <div className="card-container-tabs">
      {cards.map((card: TCard, index) => (
        <Card key={index} {...card} />
      ))}
    </div>
  );
}
