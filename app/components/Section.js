export default function Section({ id, className = "", children }) {
  return (
    <section
      id={id}
      className={`kh-sec mx-auto max-w-[1200px] px-8 pt-[112px] ${className}`}
    >
      {children}
    </section>
  );
}
