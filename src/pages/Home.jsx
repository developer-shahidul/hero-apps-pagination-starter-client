import { useLoaderData } from "react-router";
import Banner from "../ui/Banner";
import OurApps from "../ui/OurApps";
import Stats from "../ui/Stats";
import { Suspense } from "react";


const Home = () => {
  const { apps } = useLoaderData();

  return (
    <div>
      <section>
        <Banner></Banner>
      </section>
      <section className="py-10 bg-gradient-to-tl to-[#632EE3] from-[#9F62F2] ">
        <Stats></Stats>
      </section>
      <section className="py-16">
        <Suspense fallback={
          <h2>Loading...</h2>
        }>
          <OurApps apps={apps}></OurApps>
        </Suspense>

      </section>
    </div>
  );
};

export default Home;
