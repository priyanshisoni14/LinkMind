import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Modal = (props: {
  onClick: () => void;
  setModal: (value: boolean) => void;
  setReloadData: () => void;
}) => {
  const navigate = useNavigate();
  const modalRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLInputElement>(null);

  const [type, setType] = useState("Youtube"); // backend expects "type"
  const [tags, setTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState("");

  const mapTags = [
    "Productivity",
    "Tech & Tools",
    "Mindset",
    "Learning & Skills",
    "Workflows",
    "Inspiration",
  ] as const;

  const addTag = (tag: string) => {
    if (!tags.includes(tag)) setTags([...tags, tag]);
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const addCustomTag = () => {
    if (customTag.trim() !== "" && !tags.includes(customTag.trim())) {
      setTags([...tags, customTag.trim()]);
      setCustomTag("");
    }
  };

  const submitData = async () => {
    if (
      !linkRef.current?.value.trim() ||
      !titleRef.current?.value.trim()
    ) {
      toast.error("Please fill all fields");
      return;
    }

    const data = {
      link: linkRef.current.value,
      type,
      title: titleRef.current.value,
    };

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please log in first");
        navigate("/");
        return;
      }

  const res = await axios.post(
  `${import.meta.env.VITE_BACKEND_URL}/api/v1/content`,
  data,
  {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    withCredentials: true,
  }
)
      if (res.status === 200) {
        toast.success("Content added successfully!");
        props.setModal(false);
        props.setReloadData();
      } else {
        toast.error("Failed to add content");
      }
    } catch (err) {
      console.error("Error while sending data", err);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="fixed inset-0 h-screen w-full flex justify-center items-center">
      <div
        ref={modalRef}
        onClick={props.onClick}
        className="absolute inset-0 bg-pink bg-opacity-50"
      ></div>

      <div className="relative z-10 w-[30vw] h-[90vh] border-2 bg-white flex flex-col items-center rounded-xl">
        <div className="flex w-full justify-between px-4 mt-3">
          <h2 className="text-2xl font-bold text-pink-600 border-b border-pink-600">
            Add Content
          </h2>
          <div
            className="text-xl font-semibold hover:bg-slate-100 px-2 cursor-pointer"
            onClick={props.onClick}
          >
            ✕
          </div>
        </div>

        {/* Title */}
        <div className="mt-10 mb-3">
          <input
            ref={titleRef}
            type="text"
            placeholder="Title"
            maxLength={20}
            className="bg-slate-200 w-[22vw] h-10 rounded-lg p-3 text-pink placeholder:text-slate-500 placeholder:text-xl outline-none hover:bg-slate-300"
          />
        </div>

        {/* Link */}
        <div>
          <input
            ref={linkRef}
            type="text"
            required
            placeholder="Link"
            className="bg-slate-200 w-[22vw] h-10 rounded-lg p-3 text-pink placeholder:text-slate-500 placeholder:text-xl outline-none hover:bg-slate-300"
          />
        </div>

        {/* Tags */}
        <div className="mt-5 text-lg font-semibold">Choose Tags:</div>
        <div className="flex flex-wrap justify-center items-center gap-2 mt-2">
          {mapTags.map((t) =>
            tags.includes(t) ? (
              <ModalTag2 key={t} tag={t} onClick={() => removeTag(t)} />
            ) : (
              <ModalTag1 key={t} tag={t} onClick={() => addTag(t)} />
            )
          )}
        </div>

        {/* Custom tag input */}
        <div className="flex gap-2 mt-3">
          <input
            type="text"
            value={customTag}
            onChange={(e) => setCustomTag(e.target.value)}
            placeholder="Add custom tag"
            className="bg-slate-200 w-[15vw] h-9 rounded-lg p-2 text-pink outline-none"
          />
          <button
            onClick={addCustomTag}
            className="px-3 py-1 bg-pink-400 hover:bg-pink-500 text-white rounded-lg"
          >
            Add
          </button>
        </div>

        {/* Show selected tags */}
        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 justify-center">
            {tags.map((tag) => (
              <div
                key={tag}
                className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm flex items-center gap-1"
              >
                {tag}
                <button
                  onClick={() => removeTag(tag)}
                  className="text-pink-600 font-bold hover:text-pink-800"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Category */}
        <div className="mt-5 text-lg font-semibold">Choose Category:</div>
        <div className="flex gap-2 mt-2">
          {["Youtube", "Twitter", "Notion"].map((c) => (
            <button
              key={c}
              onClick={() => setType(c)}
              className={`px-2 py-1 text-xl ${
                type === c ? "bg-pink-500" : "bg-pink-300"
              } rounded-lg hover:bg-pink-400`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Submit */}
        <button
          onClick={submitData}
          className="bg-pink-500 text-lg font-bold px-5 mt-6 py-2 rounded-lg hover:bg-pink-600 text-white"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

interface TagProps {
  tag: string;
  onClick: () => void;
}

const ModalTag1 = ({ tag, onClick }: TagProps) => (
  <button
    onClick={onClick}
    className="px-2 py-1 text-xl bg-pink-300 text-pink-900 rounded-lg hover:bg-pink-400"
  >
    {tag}
  </button>
);

const ModalTag2 = ({ tag, onClick }: TagProps) => (
  <button
    onClick={onClick}
    className="px-2 py-1 text-xl bg-pink-500 text-white rounded-lg hover:bg-pink-600"
  >
    {tag}
  </button>
);

export default Modal;
