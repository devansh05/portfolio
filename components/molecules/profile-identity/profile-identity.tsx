import Avatar from "@/components/atoms/avatar/avatar";
import Heading from "@/components/atoms/heading/heading";
import Text from "@/components/atoms/text/text";

export default function ProfileIdentity() {
  return (
    <div className="flex items-center gap-3">
      <Avatar initials="DB" />

      <div>
        <Heading as="h1">Devansh Bataan</Heading>
        <Text variant="muted">AI Full Stack Engineer</Text>
      </div>
    </div>
  );
}