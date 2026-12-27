import Introduction from "@/components/organisms/introduction/introduction";
import FeaturedProjects from "@/components/organisms/featured-projects/featured-projects";
import SectionDivider from "@/components/atoms/section-divider/section-divider";

export default function Home() {
  return (
    <main className="flex flex-col gap-[clamp(3rem,6vw,4rem)] pt-[clamp(2rem,5vw,2.5rem)]">
      <Introduction />
      <SectionDivider />
      <FeaturedProjects />
    </main>
  );
}
