import Link from "next/link";

export function Nav() {
  return (
    <nav>
      <h1>Universo do programador</h1>

      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/front">Front end</Link>
        </li>
        <li>
          <Link href="/back">Back end</Link>
        </li>
      </ul>
    </nav>
  );
}