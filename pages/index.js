// pages/index.js
import Layout from "../components/Layout";
import Image from "next/image";

export default function Home() {
  return (
    <Layout>
      <section style={{ textAlign: "center", padding: "50px 20px" }}>
        <h1>Welcome to My Portfolio</h1>
        <p>
          Hi! I'm Ghazi, a web developer passionate about building web
          applications with Next.js and React.
        </p>

        <Image
          src="/profile.jpg"
          alt="Profile Picture"
          width={200}
          height={200}
          style={{ borderRadius: "50%" }}
        />
      </section>
    </Layout>
  );
}
