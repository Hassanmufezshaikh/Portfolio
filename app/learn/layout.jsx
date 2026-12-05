import Navbar from "../../src/components/Navbar/Navbar";

export default function LearnLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
