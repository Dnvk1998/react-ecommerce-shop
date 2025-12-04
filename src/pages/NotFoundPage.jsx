import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section>
      <h2>404 - Page Not Found</h2>
      <p style={{ marginTop: "8px" }}>The page you are looking for does not exist.</p>
      <p style={{ marginTop: "12px" }}>
        <Link to="/">Go back to home</Link>
      </p>
    </section>
  );
}
