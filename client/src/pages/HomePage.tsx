import { useEffect, useState, JSX } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import SideNavbar from "../components/SideNavbar";
import ShareIcon from "../icons/ShareIcon";
import PlusIcon from "../icons/PlusIcon";
import Modal from "../components/Modal";
import Card from "../components/Card";

interface ContentItem {
  _id?: string;
  contentType: "Youtube" | "Twitter" | "Notion" | string;
  tag: string;
  title: string;
  link: string;
}

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const HomePage = () => {
  const navigate = useNavigate();
  const [modal, setModal] = useState(false);
  const [reloadData, setReloadData] = useState(false);
  const [loading, setLoading] = useState(true);

  const [data1, setData] = useState<ContentItem[]>([]);
  const [ytData, setYTData] = useState<ContentItem[]>([]);
  const [notionData, setNotionData] = useState<ContentItem[]>([]);
  const [twitterData, setTwitterData] = useState<ContentItem[]>([]);
  const [dataShow, setDataShow] = useState<"All" | "Youtube" | "Notion" | "Twitter">("All");

  useEffect(() => {
    fetchingData();
  }, [reloadData]);

  const fetchingData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please log in first");
        navigate("/");
        return;
      }

      const res = await axios.get(`${BASE_URL}/api/v1/content`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      const allData = res.data?.data || [];
      setData(allData);
      setYTData(allData.filter((item: ContentItem) => item.contentType === "Youtube"));
      setNotionData(allData.filter((item: ContentItem) => item.contentType === "Notion"));
      setTwitterData(allData.filter((item: ContentItem) => item.contentType === "Twitter"));
    } catch (err) {
      console.error("Error fetching data:", err);
      toast.error("Failed to fetch your content");
    } finally {
      setLoading(false);
    }
  };

  const handleAddContent = async (newContent: { link: string; type: string; title: string }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please log in first");
        navigate("/");
        return;
      }

      const res = await axios.post(
        `${BASE_URL}/api/v1/content`,
        newContent,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (res.status === 200) {
        toast.success("Content added successfully");
        setModal(false);
        setReloadData(!reloadData);
      } else {
        toast.error("Failed to add content");
      }
    } catch (err) {
      console.error("Error adding content:", err);
      toast.error("Something went wrong");
    }
  };

  const share = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please log in first");
        navigate("/");
        return;
      }

      const res = await axios.post(
        `${BASE_URL}/api/v1/brain/share`,
        { share: true },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );

      const data = res.data;
      if (res.status === 200 && data.hash) {
        const shareLink = `${window.location.origin}/shared/${data.hash}`;
        await navigator.clipboard.writeText(shareLink);
        toast.success("Shareable link copied to clipboard");
      } else {
        toast.error(data.message || "Error generating shareable link");
      }
    } catch (err) {
      console.error("Error while sharing:", err);
      toast.error("Failed to generate shareable link");
    }
  };

  const renderCards = (items: ContentItem[]) => {
    if (loading)
      return <div className="text-2xl font-semibold text-pink-600 animate-pulse">Loading...</div>;

    if (items.length === 0)
      return <div className="text-xl text-gray-500 font-semibold">No content found yet.</div>;

    return items.map((item, idx) => (
      <Card
        key={item._id || idx}
        icon={item.contentType}
        tag={item.tag}
        title={item.title}
        link={item.link}
        reload={() => setReloadData(!reloadData)}
      />
    ));
  };

  let show: JSX.Element | JSX.Element[] = [];
  if (dataShow === "All") show = renderCards(data1);
  else if (dataShow === "Youtube") show = renderCards(ytData);
  else if (dataShow === "Notion") show = renderCards(notionData);
  else if (dataShow === "Twitter") show = renderCards(twitterData);

  return (
    <div className="flex bg-gradient-to-br from-pink-100 via-white to-pink-200 min-h-screen">
      <SideNavbar
        data1={data1}
        setData={setData}
        setYTData={setYTData}
        setNitionData={setNotionData}
        setDataShow={setDataShow}
      />

      <div className="w-full flex flex-col pb-10 px-8">
        <div className="flex justify-between items-center mt-6">
          <div className="font-extrabold text-4xl text-pink-700 tracking-tight">
            {dataShow} Notes
          </div>

          <div className="flex gap-3">
            <button
              onClick={share}
              className="flex items-center gap-2 bg-pink-200 hover:bg-pink-300 text-pink-800 px-4 py-2 rounded-xl font-semibold shadow-md transition-all"
            >
              <ShareIcon />
              Share Brain
            </button>

            <button
              onClick={() => setModal(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-pink-700 hover:from-pink-600 hover:to-pink-800 text-white px-4 py-2 rounded-xl font-semibold shadow-lg transition-all"
            >
              <PlusIcon />
              Add Content
            </button>
          </div>
        </div>

        <div className="mt-3 mb-6 h-[2px] bg-gradient-to-r from-pink-300 via-pink-400 to-pink-500 rounded-full w-[90%]" />

        <div className="flex flex-wrap gap-x-5 gap-y-6 justify-start mt-4">{show}</div>
      </div>

      {modal && (
        <Modal
          onClick={() => setModal(false)}
          setModal={setModal}
          setReloadData={() => setReloadData(!reloadData)}
          handleAddContent={handleAddContent} // Pass function to modal
        />
      )}
    </div>
  );
};

export default HomePage;
