import AppLogo from "../icons/AppLogo";
import NavFields from "./NavFields";
import YoutubeIcon from "../icons/YoutubeIcon";
import DocumentIcon from "../icons/DocumentIcon";
import All from "../icons/All";

interface Item {
  contentType: "Youtube" | "Twitter" | "Notion" | string;
  [key: string]: unknown;
}

interface SideNavbarProps {
  data1: Item[];
  setData: React.Dispatch<React.SetStateAction<Item[]>>;
  setYTData: React.Dispatch<React.SetStateAction<Item[]>>;
  setNitionData: React.Dispatch<React.SetStateAction<Item[]>>;
  setDataShow: React.Dispatch<React.SetStateAction<string>>;
}

const SideNavbar = (props: SideNavbarProps) => {
  const handleYoutube = () => {
    const ytData = props.data1.filter((item) => item.contentType === "Youtube");
    props.setYTData(ytData);
    props.setDataShow("Youtube");
  };

  const handleDocuments = () => {
    const docData = props.data1.filter(
      (item) => item.contentType === "Notion" || item.contentType === "Twitter"
    );
    props.setNitionData(docData);
    props.setDataShow("Documents");
  };

  const handleAll = () => {
    props.setDataShow("All");
  };

  return (
    <div className="w-[24vw] h-screen bg-gradient-to-b from-[#FF66B3] via-[#FF5C8A] to-[#FF3385] text-white shadow-2xl flex flex-col">
      {/* Logo Section */}
      <div className="flex gap-3 items-center pl-6 pt-7">
        <div className="bg-white/20 backdrop-blur-sm p-2 rounded-2xl border border-white/20 hover:scale-105 transition-transform duration-300">
          <AppLogo />
        </div>
        <span className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent drop-shadow-[0_1px_2px_rgba(255,255,255,0.3)]">
          LinkMind
        </span>
      </div>

      {/* Divider */}
      <div className="mt-6 mb-4 mx-6 h-[1.5px] bg-gradient-to-r from-pink-200 to-pink-50 rounded-full opacity-80"></div>

      {/* Navigation Fields */}
      <div className="flex flex-col gap-3 mt-3 px-4">
        <div
          onClick={handleAll}
          className="cursor-pointer hover:bg-white/15 transition-all duration-300 rounded-xl p-3 flex items-center gap-3 group"
        >
          <div className="text-pink-100 group-hover:text-white transition-colors duration-300">
            <All />
          </div>
          <NavFields text="All" />
        </div>

        <div
          onClick={handleYoutube}
          className="cursor-pointer hover:bg-white/15 transition-all duration-300 rounded-xl p-3 flex items-center gap-3 group"
        >
          <div className="text-red-300 group-hover:text-white transition-colors duration-300">
            <YoutubeIcon />
          </div>
          <NavFields text="YouTube" />
        </div>

        <div
          onClick={handleDocuments}
          className="cursor-pointer hover:bg-white/15 transition-all duration-300 rounded-xl p-3 flex items-center gap-3 group"
        >
          <div className="text-pink-200 group-hover:text-white transition-colors duration-300">
            <DocumentIcon />
          </div>
          <NavFields text="Documents" />
        </div>
      </div>

      {/* Footer Tagline */}
      <div className="mt-auto pb-6 px-5 text-sm text-pink-100 font-light tracking-wide text-center opacity-95">
        Organize your world with <span className="font-semibold text-white">LinkMind</span>
      </div>
    </div>
  );
};

export default SideNavbar;
