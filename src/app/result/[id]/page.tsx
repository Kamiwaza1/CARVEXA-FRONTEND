import { ResultView } from "@/components/estimator/ResultView/ResultView";

export default async function ResultPage({ params }: PageProps<"/result/[id]">) {
  const { id } = await params;
  return <ResultView id={Number(id)} />;
}
