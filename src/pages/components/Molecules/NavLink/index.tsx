export default function NavLink({ href, children }) {
  return (
    <a href={href} className="text-white hover:text-[#f3e55f] transition-colors">
      {children}
    </a>
  );
}