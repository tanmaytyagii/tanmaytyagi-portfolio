export const profile = {
  name: "Tanmay Tyagi",
  title: "Software Engineer & AI Engineer",
  city: "Greater Noida",
  location: "Greater Noida, Uttar Pradesh, India",
  email: "tanmaytyagi68@gmail.com",
  github: "https://github.com/tanmaytyagii",
  linkedin: "https://linkedin.com/in/tyagitanmay",
  codolio: "https://codolio.com/profile/tanmaytyagi/problemSolving",
  x: "https://x.com/TanmayyTyagii",
};

export const emailLink = `mailto:${profile.email}`;

export const primaryLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Codolio", href: profile.codolio },
  { label: "X", href: profile.x },
  { label: "Email", href: emailLink },
] as const;
