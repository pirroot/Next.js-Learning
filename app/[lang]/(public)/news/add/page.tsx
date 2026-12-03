import Modal from "@/components/Modal";
import NewsForm from "../../../../../components/News/news-form";

export default function NewNewsPage() {
  return (
    <main className="w-full">
      <Modal>
        <h1 className="text-2xl font-bold text-foreground">Create News</h1>
        <NewsForm />
      </Modal>
    </main>
  );
}
