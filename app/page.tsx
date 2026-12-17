import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <p className="text-sm text-blue-600">AI 엔지니어를 목표로 공부 중</p>
      <h1 className="mt-3 text-4xl font-bold">
        김인식의 개인 홈페이지에 오신 것을 환영합니다
      </h1>
      <p className="mt-5 leading-7 text-gray-600">
        AI 에이전트와 챗봇을 만들며 배운 것을 기록합니다.
        기술 글과 일상 기록을 함께 남기는 공간입니다.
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
    </main>
  );
}