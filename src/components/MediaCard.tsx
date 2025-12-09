import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { Item } from "../types/Item";

export default function MediaCard({ item }: { item: Item }) {
  const add = useCart((s) => s.add);

  return (
    <div className="card shadow-sm">
      {item.mediaType === "image" ? (
        <img src={item.mediaUrl} className="card-img-top" />
      ) : (
        <video src={item.mediaUrl} className="card-img-top" controls />
      )}

      <div className="card-body">
        <h5 className="card-title">{item.title}</h5>
        <p className="card-text">${item.price}</p>

        <div className="d-flex justify-content-between">
          <button
            className="btn btn-primary"
            onClick={() => add(item)}
          >
            Add to Cart
          </button>

          <Link to={`/media/${item.id}`} className="btn btn-outline-secondary">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";

export default function Cart() {
  const { items, remove, clear } = useCart();
  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <div>
      <h2 className="fw-bold mb-4">Your Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty. <Link to="/">Go shopping</Link></p>
      ) : (
        <>
          <table className="table">
            <tbody>
              {items.map((i) => (
                <tr key={i.id}>
                  <td>{i.title}</td>
                  <td>${i.price}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => remove(i.id)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h4>Total: ${total}</h4>

          <button className="btn btn-outline-danger me-2" onClick={clear}>
            Clear Cart
          </button>

          <button className="btn btn-success">
            Checkout (connect backend later)
          </button>
        </>
      )}
    </div>
  );
}

