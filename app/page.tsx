import Introduction from "@/components/organisms/introduction/introduction";
import FeaturedProjects from "@/components/organisms/featured-projects/featured-projects";
import SectionDivider from "@/components/atoms/section-divider/section-divider";
import FeaturedExperience from "@/components/organisms/featured-experience/featured-experience";
import FeaturedBlogs from "@/components/organisms/featured-blogs/featured-blogs";
import BeyondWork from "@/components/organisms/beyond-work/beyond-work";

export default function Home() {
  return (
    <main className="flex flex-col gap-[clamp(1rem,2vw,1.25rem)] pt-[clamp(2rem,5vw,2.5rem)]">
      <Introduction />
      <SectionDivider />
      <FeaturedProjects />
      <SectionDivider />
      <FeaturedExperience />
      <SectionDivider />
      <FeaturedBlogs />
      <SectionDivider />
      <BeyondWork />
      <SectionDivider />
    </main>
  );
}
