const RESUME_FILE_ID = "1EzEL3db7YLX3jClEOF5O-ZMGKIlMeK6w";
export const EXTERNAL_LINKS = {
  github: "https://github.com/devansh05",
  linkedin: "https://www.linkedin.com/in/devansh-bataan-488453189/",
  email: "mailto:devanshbataan.dev@gmail.com",
  youtube: "https://www.youtube.com/@devanshbataan",
  instagram: "https://www.instagram.com/devanshbataan.dev/",
  x: "https://x.com/devanshrordev",
  phone: "tel:+918950462763",
  resume: `https://drive.google.com/file/d/${RESUME_FILE_ID}/view`,
} as const;

export const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`;
