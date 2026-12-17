export default function BlogPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">글</h1>
      <p className="mt-4 text-gray-600">
        기술 공부 기록과 일상 기록을 함께 남깁니다.
      </p>

      <section className="mt-8 space-y-4">
        <article className="rounded-2xl border p-5">
          <p className="text-sm font-medium text-blue-600">기술</p>
          <h2 className="mt-2 text-xl font-bold">GitHub 첫 커밋 기록</h2>
          <p className="mt-2 leading-7 text-gray-600">
            VS Code에서 README를 수정하고 커밋과 동기화까지 해본 과정을
            정리할 예정입니다.
          </p>
          <p className="mt-3 text-sm text-gray-500">2026.12.17</p>
        </article>

        <article className="rounded-2xl border p-5">
          <p className="text-sm font-medium text-orange-600">일상</p>
          <h2 className="mt-2 text-xl font-bold">개인 홈페이지 만들기 시작</h2>
          <p className="mt-2 leading-7 text-gray-600">
            AI 포트폴리오와 일상 기록을 함께 담을 홈페이지를 직접 만들기
            시작했습니다.
          </p>
          <p className="mt-3 text-sm text-gray-500">2026.12.17</p>
        </article>
      </section>
    </main>
  );
}