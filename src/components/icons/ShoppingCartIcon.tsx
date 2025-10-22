interface ShoppingCartIconProps {
  className?: string;
}

export default function ShoppingCartIcon({ className }: ShoppingCartIconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M9 2L7.17 4H3C2.45 4 2 4.45 2 5C2 5.55 2.45 6 3 6H4L7.6 13.59C8.01 14.55 8.96 15.19 10 15.19H18C19.04 15.19 19.99 14.55 20.4 13.59L22.95 7.75C23.16 7.29 23.06 6.74 22.7 6.39C22.35 6.04 21.78 5.95 21.33 6.17L18 7.83H7L6.43 6.73C6.17 6.26 5.83 5.66 5.66 5.26L7 4H18C18.55 4 19 3.55 19 3C19 2.45 18.55 2 18 2H9ZM8 18C6.9 18 6 18.9 6 20C6 21.1 6.9 22 8 22C9.1 22 10 21.1 10 20C10 18.9 9.1 18 8 18ZM18 18C16.9 18 16 18.9 16 20C16 21.1 16.9 22 18 22C19.1 22 20 21.1 20 20C20 18.9 19.1 18 18 18Z"
        fill="currentColor"
      />
    </svg>
  );
}

