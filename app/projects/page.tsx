export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">프로젝트</h1>
      <p className="mt-4 text-gray-600">
        AI 에이전트와 챗봇 프로젝트를 이곳에 정리합니다.
      </p>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border p-5">
          <p className="text-sm font-medium text-blue-600">기획 중</p>
          <h2 className="mt-2 text-xl font-bold">회의 후속조치 에이전트</h2>
          <p className="mt-3 leading-7 text-gray-600">
            회의록에서 할 일과 담당자, 기한을 추출하고 일정 등록과 후속
            메일 초안을 사람 승인 후 실행하는 업무 자동화 에이전트입니다.
          </p>
          <p className="mt-4 text-sm text-gray-500">
            Next.js · TypeScript · LLM 도구 호출
          </p>
        </article>

        <article className="rounded-2xl border p-5">
          <p className="text-sm font-medium text-blue-600">준비 중</p>
          <h2 className="mt-2 text-xl font-bold">문서 기반 RAG 챗봇</h2>
          <p className="mt-3 leading-7 text-gray-600">
            문서를 근거로 출처를 인용하며 답하고, 문서에 없는 내용은
            모른다고 답하는 챗봇입니다.
          </p>
          <p className="mt-4 text-sm text-gray-500">
            RAG · 임베딩 · 벡터 검색
          </p>
        </article>
      </section>
    </main>
  );
}