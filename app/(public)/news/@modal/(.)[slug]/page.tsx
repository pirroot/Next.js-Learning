import { Suspense } from "react";
import Modal from "@/components/Modal";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default function InterceptedNewsPage({ params }: Props) {
  return (
    <Suspense fallback={<p>در حال بارگذاری خبر...</p>}>
      <NewsModalContent params={params} />
    </Suspense>
  );
}

async function NewsModalContent({ params }: Props) {
  const { slug } = await params;

  return (
    <Modal>
      <h2>جزئیات خبر: {slug}</h2>
    </Modal>
  );
}
