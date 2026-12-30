// Page paths and browser-tab titles. The build also uses this list to create a
// real file for each page, so links like sutha.tech/card open directly.
export const pages = {
  "/": "Sutha",
  "/about": "About | Sutha",
  "/projects": "Projects | Sutha",
  "/skills": "Skills | Sutha",
  "/contact": "Contact | Sutha",
  "/card": "Suthakaran Siva - Contact",
};

export const titleFor = (path) => pages[path.replace(/(.)\/$/, "$1")] ?? "Sutha";
