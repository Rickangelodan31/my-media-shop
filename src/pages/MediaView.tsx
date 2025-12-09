import { useParams } from "react-router-dom";
import { Item } from "../types/Item";
import { fetchItems } from "../lib/api";

export default function MediaView() {
  const { id } = useParams();
  const [item, setItem] = useState<Item | null>(null);

  useEffect(() => {
    fetchItems().then(items => setItem(items.find(i => i.id === id) || null));
  }, [id]);

  if (!item) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="mb-3 fw-bold">{item.title}</h2>
      {item.mediaType === "image" ? (
        <img src={item.mediaUrl} className="img-fluid" />
      ) : (
        <video src={item.mediaUrl} className="w-100" controls />
      )}
      <p className="mt-2">Price: ${item.price}</p>
    </div>
  );
}
