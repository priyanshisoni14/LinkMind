import DocumentIcon from "../icons/DocumentIcon";
import NotionIcon from "../icons/NotionIcon";
import DeleteIcon from "../icons/DeleteIcon";
import Tags from "./Tags";
import { format } from "date-fns";
import { JSX, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TwitterIcon from "../icons/TwitterIcon";

interface CardProps {
  icon: "Youtube" | "Twitter" | "Notion";
  tag: "Productivity" | "Tech & Tools" | "Mindset" | "Learning & Skills" | "Workflows" | "Inspiration";
  title: string;
  link: string;
  reload?: () => void;
}

const Card = ({ icon, tag, title, link, reload }: CardProps) => {
  const navigate = useNavigate();
  const date = format(new Date(), "dd MMM yyyy");
  const [thumbnail, setThumbnail] = useState<string | null>(null);

  // --- Extract YouTube ID from link ---
  const getYoutubeId = (url: string): string | null => {
    const regularFormat = url.split("v=");
    if (regularFormat.length > 1) return regularFormat[1].split("&")[0];

    const shortFormat = url.split("youtu.be/");
    if (shortFormat.length > 1) return shortFormat[1].split("?")[0];

    return null;
  };

  // --- Set YouTube thumbnail when link changes ---
  useEffect(() => {
    const videoId = getYoutubeId(link);
    if (videoId) setThumbnail(`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`);
    else setThumbnail(null);
  }, [link]);

  // --- Handle delete ---
  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please log in first");
        navigate("/");
        return;
      }

      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/v1/delete/${encodeURIComponent(title)}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      if (res.ok) {
        alert("Item deleted successfully 💖");
        if (reload) reload();
      } else {
        const error = await res.text();
        alert(`Failed to delete item: ${error}`);
      }
    } catch (err) {
      console.error("Error deleting item:", err);
      alert("Something went wrong while deleting.");
    }
  };

  // --- Render content based on icon type ---
  const renderContent = (): JSX.Element => {
    switch (icon) {
      case "Youtube":
        return (
          <div className="flex justify-center pt-6 items-center">
            {thumbnail ? (
              <a href={link} target="_blank" rel="noopener noreferrer">
                <img src={thumbnail} alt={title} className="w-[90%] rounded-lg" />
              </a>
            ) : (
              <p className="text-pink-400">No thumbnail available</p>
            )}
          </div>
        );

      case "Twitter":
        return (
          <div className="flex justify-center pt-6 items-center">
            <a href={link} target="_blank" rel="noopener noreferrer">
              <div className="w-[90%] rounded-lg flex justify-center text-pink-500">
                <TwitterIcon />
              </div>
            </a>
          </div>
        );

      case "Notion":
        return (
          <div className="flex justify-center pt-6 items-center">
            <a href={link} target="_blank" rel="noopener noreferrer">
              <div className="w-[90%] rounded-lg flex justify-center text-pink-500">
                <NotionIcon />
              </div>
            </a>
          </div>
        );

      default:
        return <p className="text-gray-400 text-center">No content available</p>;
    }
  };

  return (
    <div
      className="
        border border-pink-200
        w-[19vw] h-[50vh]
        rounded-xl
        bg-pink-50
        shadow-md shadow-pink-200
        hover:shadow-pink-400/50
        transition-all
        duration-200
        hover:scale-[1.02]
        relative
        overflow-hidden
      "
    >
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-pink-200 bg-pink-100">
        <div className="flex items-center gap-2 text-pink-700">
          <DocumentIcon />
          <h2 className="font-semibold text-lg truncate">{title}</h2>
        </div>
        <button
          onClick={handleDelete}
          className="text-pink-600 hover:text-pink-800 transition-colors"
          aria-label="Delete item"
        >
          <DeleteIcon />
        </button>
      </div>

      {/* Main Preview */}
      {renderContent()}

      {/* Tag */}
      <div className="flex gap-3 pt-4 pl-5">
        <Tags tagTypes={tag} />
      </div>

      {/* Footer */}
      <div className="absolute bottom-3 left-5 text-sm text-pink-500">
        Created on: <span className="font-medium text-pink-700">{date}</span>
      </div>
    </div>
  );
};

export default Card;
