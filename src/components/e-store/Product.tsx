import productData from "@/data/productData";
export default function Product(props: (typeof productData)[0]) {
  return (
    <li className={`product ${props.soldOut ? "sold-out" : ""}`}>
      <img src={props.photoName} alt="" />
      <div className="">
        <h3>{props.name}</h3>
        <p>{props.description}</p>
        <span>{props.soldOut ? "SOLD OUT" : props.price}</span>
      </div>
    </li>
  );
}
