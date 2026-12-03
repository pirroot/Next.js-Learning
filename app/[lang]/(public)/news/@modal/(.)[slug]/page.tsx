import Modal from "@/components/Modal";
import { getOneNews } from "@/lib/news";
import { Suspense } from "react";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default function InterceptedNewsPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl rounded-2xl bg-background p-6 shadow-xl border border-border">
            <div className="flex flex-col gap-4 animate-pulse">
              <div className="h-8 w-3/4 rounded bg-muted" />
              <div className="h-4 w-full rounded bg-muted" />
              <div className="h-4 w-5/6 rounded bg-muted" />
              <div className="h-4 w-2/3 rounded bg-muted" />
              <div className="mt-4 h-3 w-24 rounded bg-muted" />
            </div>
          </div>
        </div>
      }
    >
      <NewsModalContent params={params} />
    </Suspense>
  );
}

async function NewsModalContent({ params }: Props) {
  const { id } = await params;
  const detail = await getOneNews(Number(id) as number);

  if (!detail) {
    return (
      <Modal>
        <p className="text-muted-foreground">خبری یافت نشد.</p>
      </Modal>
    );
  }

  return (
    <Modal>
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-foreground">{detail.title}</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {detail.content}
        </p>
        <span className="text-xs text-muted-foreground">
          {detail.createdAt.toLocaleDateString()}
        </span>
      </div>
    </Modal>
  );
}
