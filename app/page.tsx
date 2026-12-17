import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <p className="text-sm text-blue-600">AI 엔지니어를 목표로 공부 중</p>
      <h1 className="mt-3 text-4xl font-bold">
        김인식 홈페이지에 오신 것을 환영합니다
      </h1>
      <p className="mt-5 leading-7 text-gray-600">
        AI 에이전트와 챗봇을 만들며 배운 것을 기록 중.
        기술 글과 일상 기록을 함께 남기려고 노력 중.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/projects"
          className="rounded-full bg-blue-600 px-5 py-2 text-white"
        >
          프로젝트 보기
        </Link>
        <Link href="/blog" className="rounded-full border px-5 py-2">
          글 읽기
        </Link>
      </div>
      <section className="mt-14 rounded-2xl border bg-gray-50 p-6">
  <h2 className="text-xl font-bold">요즘</h2>
  <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-600">
    <li>개인 홈페이지를 Next.js로 직접 구현 중</li>
    <li>Git과 GitHub 사용법 익히는 중</li>
    <li>AI 에이전트와 RAG 챗봇 프로젝트 기획 중</li>
  </ul>
</section>
    </main>
    
  );
}