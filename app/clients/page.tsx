import type { Metadata } from "next";
import { WaterBackdrop } from "@/components/WaterBackdrop";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/BrandElements";
import { CustomerStream } from "@/components/CustomerStream";
import { CUSTOMERS } from "@/lib/customers";

export const metadata: Metadata = {
  title: "Our Valuable Customers",
  description:
    "Factories, mills, hospitals, schools, hotels and homes using water treatment plants from Asian Aqua Park, with the plant capacity installed for each.",
};

export default function ClientsPage() {
  return (
    <>
      <Navbar />
      <main className="hero-aqua relative flex-1 overflow-x-clip py-14 sm:py-20">
        <WaterBackdrop />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            title="Our Valuable Customers"
            description={`${CUSTOMERS.length} factories, mills, hospitals, schools, hotels and homes. Scroll to follow the water as the plants get bigger.`}
            className="mb-6"
          />
          <CustomerStream />
        </div>
      </main>
      <Footer />
    </>
  );
}
