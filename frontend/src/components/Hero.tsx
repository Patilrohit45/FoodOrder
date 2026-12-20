import hero from "../assets/hero.svg";

export default function Hero() {
  return (
    <div>
      <img
        src={hero}
        alt="Fresh takeaway meals ready to order"
        className="w-full max-h-[600px] object-cover"
      />
    </div>
  );
}
