import { adminConfigured, isAdmin } from "@/lib/shop/admin";
import { database, type Order } from "@/lib/shop/store";
import { formatMoney } from "@/lib/shop/catalog";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Shop orders",
  robots: { index: false, follow: false },
};
export default async function Orders({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  if (!(await isAdmin()))
    return (
      <section className="section wrap admin-login">
        <p className="eyebrow">SHIVANGI RAI / PRIVATE SHOP DESK</p>
        <h1>
          Your orders.
          <br />
          In one place.
        </h1>
        {!adminConfigured() ? (
          <p>
            The private shop desk is ready to connect. Owner access and order
            storage must be configured before it opens.
          </p>
        ) : (
          <form action="/api/admin/login" method="POST">
            <label>
              Shop password
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
              />
            </label>
            {error && (
              <p role="alert">
                {error === "wait"
                  ? "Please wait a few minutes before trying again."
                  : error === "setup"
                    ? "The shop connection is unavailable."
                    : "That password did not match. Please try again."}
              </p>
            )}
            <button className="button">Open shop desk ↗</button>
          </form>
        )}
      </section>
    );
  let orders: (Order & {
    created_at: Date;
    fulfilment_status: string;
    tracking_url: string | null;
  })[];
  try {
    orders = (
      await database().query(
        "SELECT * FROM shop_orders ORDER BY created_at DESC LIMIT 100",
      )
    ).rows;
  } catch {
    return (
      <section className="section wrap">
        <h1>Order storage is unavailable.</h1>
        <p>Please check the shop connection and try again.</p>
      </section>
    );
  }
  return (
    <section className="section wrap">
      <div className="section-heading">
        <div>
          <p className="eyebrow">PRIVATE SHOP DESK / LATEST 100 ORDERS</p>
          <h1>Orders & delivery.</h1>
        </div>
        <form method="POST" action="/api/admin/logout">
          <button className="button">Sign out</button>
        </form>
      </div>
      {orders.length === 0 ? (
        <p>No orders yet. New orders will appear here once the shop opens.</p>
      ) : (
        <div className="admin-orders">
          {orders.map((order) => (
            <article key={order.id}>
              <div className="admin-order-heading">
                <strong>
                  {formatMoney(order.amount)} · {order.status}
                </strong>
                <span>
                  {new Date(order.created_at).toLocaleDateString("en-IN")}
                </span>
              </div>
              <p className="order-id">{order.id}</p>
              <h2>{order.customer.name}</h2>
              <p>
                {order.customer.email} · {order.customer.phone}
              </p>
              <p>
                {order.customer.address}, {order.customer.city},{" "}
                {order.customer.state}, {order.customer.pincode}
              </p>
              <ul>
                {order.snapshot.lines.map((line) => (
                  <li key={line.id}>
                    {line.quantity} × {line.name}
                  </li>
                ))}
              </ul>
              {order.status === "paid" && (
                <form method="POST" action="/api/admin/fulfilment">
                  <input type="hidden" name="id" value={order.id} />
                  <label>
                    Delivery stage
                    <select
                      name="status"
                      defaultValue={order.fulfilment_status}
                    >
                      <option value="unfulfilled">To prepare</option>
                      <option value="packed">Packed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </label>
                  <label>
                    Courier tracking link
                    <input
                      type="url"
                      name="tracking"
                      placeholder="https://"
                      defaultValue={order.tracking_url || ""}
                    />
                  </label>
                  <button className="button">Save delivery update</button>
                </form>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
