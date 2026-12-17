import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-bold">
          김인식
        </Link>
        <div className="flex gap-4 text-sm">
          <Link href="/projects">프로젝트</Link>
          <Link href="/blog">글</Link>
          <Link href="/about">소개</Link>
        </div>
      </nav>
    </header>
  );
}