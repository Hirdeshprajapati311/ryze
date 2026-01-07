import { Link } from '@tanstack/react-router';

type Path = {
  name: string;
  path: string;
}

const paths: Path[] = [
  { name: "Ryze", path: "/" },
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" }
]

export default function Header() {
  return (
    <header className="header w-full">
      <nav className='flex w-full p-4'>
        <ul className="flex gap-4 ">
          {paths.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`[&.active]:font-bold hover:text-blue-500 ${item.path === "/"?"font-falling-sky":""}`}
                activeOptions={{ exact: item.path === "/" }}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}