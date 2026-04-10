import { FC } from "react";
import Navigation from "../Navigation/Navigation";
import BG from "../../assets/images/bg.png";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  return (
    <div
      style={{ "--image-url": `url(${BG})` } as React.CSSProperties}
      className={`h-screen flex bg-[image:var(--image-url)] bg-cover bg-no-repeat`}
    >
      <Navigation />
      <div className="pt-[4rem] flex grow">{children}</div>
    </div>
  );
};

export default Layout;
