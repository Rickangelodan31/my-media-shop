import { useCart } from "../hooks/useCart";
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
import { useCart } from "../hooks/useCart";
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
