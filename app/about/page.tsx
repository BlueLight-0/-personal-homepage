export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">소개</h1>
      <p className="mt-4 leading-7 text-gray-600">
        안녕하세요, 김인식입니다. AI 엔지니어를 목표로 AI 에이전트와
        챗봇을 공부하고 있습니다. 이 홈페이지는 디자인 시안만 AI 도움을
        받고, 구현은 직접 하며 배우는 과정까지 기록하는 공간입니다.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">지금 공부 중</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-600">
          <li>Git과 GitHub, VS Code 사용법</li>
          <li>Next.js와 TypeScript로 홈페이지 만들기</li>
          <li>LLM 도구 호출과 에이전트 설계</li>
          <li>RAG와 임베딩, 벡터 검색</li>
          <li>평가셋을 만들어 정확도와 비용 측정하기</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">목표</h2>
        <p className="mt-4 leading-7 text-gray-600">
          업무를 끝까지 처리하는 에이전트와, 출처를 인용하며 답하는
          챗봇을 직접 만들어 포트폴리오로 보여주는 것입니다.
        </p>
      </section>
    </main>
  );
}