import { Helmet } from "react-helmet-async";

export default function News() {
  return (
    <>
      <Helmet>
        <title>News | SI Technology</title>
        <meta name="description" content="Latest news and updates from SI Technology." />
      </Helmet>
      <div className="min-h-[70vh] w-full bg-white pt-[92px] sm:pt-[100px] lg:pt-[108px]" />
    </>
  );
}

