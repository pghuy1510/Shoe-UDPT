// src/components/CartDisplay.jsx
import React from 'react';
import { useCart } from '../hooks/useCart';

function CartDisplay() {
  const { cart, cartLoading, cartError } = useCart();

  if (cartLoading) {
    return <p>Đang tải giỏ hàng...</p>;
  }

  if (cartError) {
    return <p style={{ color: 'red' }}>Lỗi tải giỏ hàng: {cartError}</p>;
  }

  if (!cart || !cart.id) {
    return <p>Bạn chưa có giỏ hàng nào.</p>;
  }

  const totalItems = cart.items ? cart.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
  const totalPrice = cart.items ? cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0) : 0;

// function CartDisplay() {
//   const [cart, setCart] = useState(null);
//   const [cartLoading, setCartLoading] = useState(true);
//   const [cartError, setCartError] = useState(null);

//   useEffect(() => {
//     async function fetchCart() {
//       setCartLoading(true);
//       setCartError(null);

//       try {
//         // Gọi order-service với failover (3001 -> 3003)
//         const data = await requestWithFailover("order", "/api/cart", {
//           method: "GET",
//         });
//         setCart(data);
//       } catch (err) {
//         console.error("❌ Lỗi khi lấy giỏ hàng:", err);
//         setCartError("Không thể kết nối tới order-service (cả 2 cổng đều lỗi)");
//       } finally {
//         setCartLoading(false);
//       }
//     }

//     fetchCart();
//   }, []);

//   if (cartLoading) {
//     return <p>Đang tải giỏ hàng...</p>;
//   }

//   if (cartError) {
//     return <p style={{ color: "red" }}>Lỗi tải giỏ hàng: {cartError}</p>;
//   }

//   if (!cart || !cart.id) {
//     return <p>Bạn chưa có giỏ hàng nào.</p>;
//   }

//   const totalItems = cart.items
//     ? cart.items.reduce((sum, item) => sum + item.quantity, 0)
//     : 0;
//   const totalPrice = cart.items
//     ? cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
//     : 0;
  return (
    <div
      className="cart-display-container"
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "20px",
        marginTop: "30px",
        maxWidth: "400px",
        margin: "30px auto",
      }}>
      <h2>Giỏ hàng của bạn (ID: {cart.id})</h2>
      {totalItems === 0 ? (
        <p>Giỏ hàng của bạn đang trống.</p>
      ) : (
        <>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {cart.items &&
              cart.items.map((item) => (
                <li
                  key={item.product_id}
                  style={{
                    borderBottom: "1px dashed #eee",
                    padding: "10px 0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}>
                  <span>
                    {item.product_id} (x{item.quantity})
                  </span>
                  <span>{item.price * item.quantity} VNĐ</span>
                </li>
              ))}
          </ul>
          <div
            style={{
              marginTop: "20px",
              borderTop: "1px solid #ddd",
              paddingTop: "15px",
              fontWeight: "bold",
              display: "flex",
              justifyContent: "space-between",
            }}>
            <span>Tổng cộng:</span>
            <span>{totalPrice} VNĐ</span>
          </div>
          <button
            style={{
              padding: "10px 20px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "20px",
              width: "100%",
            }}>
            Thanh toán
          </button>
        </>
      )}
    </div>
  );
}

export default CartDisplay;