import style from "./style.module.css";

export type CardProps = { title: string; onClick?: () => void };

function Card({ title, onClick }: CardProps) {
  return (
    <div className={style.container} onClick={onClick}>
      {title}
    </div>
  );
}

export default Card;
