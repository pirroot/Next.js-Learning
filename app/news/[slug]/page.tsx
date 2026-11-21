import { useParams } from "next/navigation";

export default function NewsDetailPage() {
  const { id } = useParams();

  return <h1>News Detail Page - ID: {id}</h1>;
}
