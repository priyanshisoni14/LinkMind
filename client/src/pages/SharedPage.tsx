import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Card from "../components/Card";

interface SharedItem {
  contentType: string;
  tag: string;
  title: string;
  link: string;
}

const SharedPage = () => {
  const { id } = useParams<{ id: string }>();
  const [sharedData, setSharedData] = useState<SharedItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchSharedData() {
      try {
        const res = await fetch(`http://localhost:3000/api/v1/shared/${id}`);
        const data = await res.json();
        if (res.ok && data.shared) {
          setSharedData(data.shared);
        } else {
          console.error("No shared content found for this ID.");
        }
      } catch (err) {
        console.error("Error fetching shared data:", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchSharedData();
    }
  }, [id]);

  return (
    <div className="bg-slate-200 w-full min-h-screen">
      <div className="flex justify-between">
        <div className="font-bold text-3xl mt-4 ml-8">
          Shared Content (ID: <span className="text-pink-600">{id}</span>)
        </div>
      </div>

      <div className="ml-7 mt-6 flex flex-wrap gap-x-3 gap-y-5">
        {loading ? (
          <div className="text-2xl font-semibold">Loading...</div>
        ) : sharedData.length > 0 ? (
          sharedData.map((item, idx) => (
            <Card
              key={idx}
              icon={item.contentType}
              tag={item.tag}
              title={item.title}
              link={item.link}
            />
          ))
        ) : (
          <div className="text-2xl font-semibold">No shared content found.</div>
        )}
      </div>
    </div>
  );
};

export default SharedPage;
