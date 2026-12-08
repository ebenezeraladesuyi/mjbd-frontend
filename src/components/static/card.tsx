import { FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export interface CardProps {
  id: string;
  image: string;
  name: string;
  category: string;
  price: string;
  color: string;
  size: string;
  description: string;
  button: string;
  comingSoon?: boolean;
}

const Card = ({
  id,
  image,
  name,
  category,
  price,
  color,
  size,
  description,
  button,
  comingSoon = false,
}: CardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (comingSoon) return;
    localStorage.setItem("selectedProductId", id);
    navigate("/available", { state: { id } });
  };

  return (
    <div
      className={[
        "group relative flex w-full flex-col h-full min-h-[420px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300",
        comingSoon
          ? "opacity-80 cursor-not-allowed"
          : "hover:-translate-y-1 hover:shadow-xl",
      ].join(" ")}
    >
      {/* image */}
      <div className="relative aspect-4/5 w-full overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={name}
          className={[
            "h-full w-full object-cover transition-transform duration-500",
            comingSoon ? "" : "group-hover:scale-105",
          ].join(" ")}
        />

        {/* badge (top-left) */}
        {description && (
          <span className="absolute left-2 top-2 rounded-full bg-[#010738] px-2 py-0.5 text-[10px] font-semibold text-white">
            {description}
          </span>
        )}

        {/* coming soon overlay */}
        {comingSoon && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#010738]">
              Coming Soon
            </span>
          </div>
        )}
      </div>

      {/* details */}
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-extrabold text-[#f81121] sm:text-base">
            {name}
          </h3>
          <span className="shrink-0 text-sm font-bold text-[#010738] sm:text-base">
            ₦{price}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 sm:text-xs">
          <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium">
            {category}
          </span>
          {color && (
            <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium">
              {color}
            </span>
          )}
          {size && (
            <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium">
              Size {size}
            </span>
          )}
        </div>

        <button
          onClick={handleClick}
          disabled={comingSoon}
          className={[
            "mt-auto flex h-9 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-semibold text-white transition-all duration-300 sm:text-sm",
            comingSoon
              ? "cursor-not-allowed bg-slate-400"
              : "bg-[#0D234F] hover:bg-[#010738] active:scale-[0.98]",
          ].join(" ")}
        >
          {comingSoon ? "Coming Soon" : button}
          {!comingSoon && (
            <FaArrowRightLong className="transition-transform duration-300 group-hover:translate-x-1" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Card;