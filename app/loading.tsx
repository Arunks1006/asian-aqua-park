import { Navbar } from "@/components/Navbar";
import { PageSkeleton } from "@/components/Skeletons";

export default function Loading() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageSkeleton />
      </main>
    </>
  );
}
