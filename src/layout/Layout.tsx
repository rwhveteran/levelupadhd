import { Outlet } from "react-router-dom";
import UltraSidebar from "../public/components/UltraSidebar";
import HeaderHero from "../public/components/HeaderHero";
import IconRail from "../components/IconRail";

const Layout = () => {
  return (
    <div style={{ display: "flex" }}>
      <IconRail />
      <UltraSidebar />
      <div
        style={{
          marginLeft: "368px",
          flex: 1,
          minHeight: "100vh",
          background: "linear-gradient(180deg, #0f2a44 0%, #1b4d73 100%)",
          overflow: "hidden",
        }}
      >
        <div className="w-full bg-yellow-400 text-black text-sm px-6 py-2 flex justify-between items-center">
          <div className="font-semibold">
            ADHD Next-Generation Behavioral Intelligence Platform
          </div>
          <div className="flex gap-6 text-sm">
            <span>(747) 444-4808</span>
            <span>rhveteran@gmail.com</span>
            <span className="cursor-pointer hover:underline">Contact</span>
            <span className="cursor-pointer hover:underline">Get Help</span>
            <span className="cursor-pointer hover:underline">ADHD Guides</span>
            <span className="cursor-pointer hover:underline">Login</span>
          </div>
        </div>
        <HeaderHero />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
