import React from "react";

export default function Star({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const full = i + 1 <= Math.floor(rating);
        const half = i + 1 > Math.floor(rating) && i < rating;

        return (
          <svg
            key={i}
            className="w-4 h-4"
            viewBox="0 0 20 20"
            aria-hidden
          >
            <defs>
              <linearGradient id={`half-star-${i}`}>
                <stop offset="50%" stopColor="#FACC15" />
                <stop offset="50%" stopColor="transparent" />
              </linearGradient>
            </defs>

            <path
              d="M10 1.5l2.6 5.27 5.81.84-4.2 4.09.99 5.78L10 15.77 4.8 17.48l.99-5.78L1.6 7.61l5.81-.84L10 1.5z"
              fill={
                full
                  ? "#FACC15"
                  : half
                  ? `url(#half-star-${i})`
                  : "none"
              }
              stroke="#374151"
              strokeWidth="1.2"
            />
          </svg>
        );
      })}

    </div>
  );
}
