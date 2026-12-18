import "./globals.css";
export const metadata = {
  title: "TaskFlow | Project & task management",
  description: "Plan projects, assign tasks and move work across a team board.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
