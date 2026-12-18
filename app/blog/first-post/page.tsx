import Link from "next/link";

export default function FirstPostPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/blog" className="text-sm text-blue-600">
        ← 글 목록으로
      </Link>
      <p className="mt-8 text-sm font-medium text-orange-600">일상</p>
      <h1 className="mt-2 text-3xl font-bold">개인 홈페이지 만들기 시작</h1>
      <p className="mt-3 text-sm text-gray-500">2026.12.18</p>

      <div className="mt-8 space-y-5 leading-8 text-gray-700">
        <p>
          AI 엔지니어로서 AI와 함께 만들어, 나의 전문 분야를 더 넓히고
          기술력을 끌어올리기 위해 직접 구현하기로 함.
        </p>
        <p>
          인코딩 오류와 배포에서 새 버전으로 안 됐을 때 곤란했고, 오류
          메시지를 분석해서 풀었다.
        </p>
        <p>
          배포된 주소를 처음 열었을 때는 노력의 결실이 열매를 맺었다는
          느낌이 들어 굉장히 상쾌한 기분이었다.
        </p>
        <p>
          다음에는 빈 공간을 채워가며 더 크게 진화하고, 디자인도 바꾸어
          최종적으로 완성시키고 싶다.
        </p>
      </div>
    </main>
  );
}