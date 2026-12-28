import styles from "./page-loader.module.css";

const loaderScript = `
  (() => {
    try {
      const key = "portfolio-loader-seen";

      if (sessionStorage.getItem(key)) return;

      sessionStorage.setItem(key, "true");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      document.documentElement.setAttribute(
        "data-page-loader",
        "visible"
      );
    } catch {
      // Skip the animation when browser storage is unavailable.
    }
  })();
`;

export default function PageLoader() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: loaderScript }}
      />

      <div className={styles.loader} aria-hidden="true">
        <div className={styles.dots}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
      </div>
    </>
  );
}