import SocialLinks from "@/components/molecules/social-links/social-links";

import styles from "./social-sidebar.module.css";

export default function SocialSidebar() {
  return (
    <aside className={styles.socialSidebar}>
      <SocialLinks />
    </aside>
  );
}
