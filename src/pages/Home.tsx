import MediaCard from "../components/MediaCard";
import { Item } from "../types/Item";

const demoItems: Item[] = [
  { id: "1", title: "Sunset", price: 5, mediaUrl: "/demo1.jpg", mediaType: "image" },
  { id: "2", title: "Ocean Clip", price: 10, mediaUrl: "/demo2.mp4", mediaType: "video" },
];

export default function Home() {
  return (
    <div>
      <h2 className="mb-3 fw-bold">Latest Media</h2>

      <div className="row g-4">
        {demoItems.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4">
            <MediaCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
