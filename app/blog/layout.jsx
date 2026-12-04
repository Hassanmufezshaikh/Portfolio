import Navbar from "../../src/components/Navbar/Navbar";

export default function BlogLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
