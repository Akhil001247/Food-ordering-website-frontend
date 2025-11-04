import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // 🏠 delivery address fields
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  // Apply coupon
  const applyCoupon = async () => {
    if (!coupon) return toast.error("Enter a coupon code");

    try {
      const { data } = await api.post("/coupons/apply", {
        code: coupon,
        orderTotal: totalPrice,
      });

      setDiscount(data.discountAmount);
      setAppliedCoupon(data.coupon.code);
      toast.success(`Coupon applied: ₹${data.discountAmount.toFixed(2)} off`);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Invalid coupon");
      setDiscount(0);
      setAppliedCoupon(null);
    }
  };

  const finalTotal = totalPrice - discount;

  // Place order
  const placeOrder = async () => {
    if (!address || !city || !state || !pincode) {
      return toast.error("Please fill all delivery address fields");
    }

    try {
      const orderPayload = {
        items: items.map((it) => ({
          food: it._id,
          qty: it.qty,
          price: it.price,
        })),
        totalPrice: finalTotal,
        paymentMethod: "COD",
        coupon: appliedCoupon || null,
        deliveryAddress: {
          address,
          city,
          state,
          pincode,
        },
      };

      await api.post("/orders", orderPayload);
      toast.success("Order placed!");
      clearCart();
      navigate(`/orders`);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Order failed");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 shadow dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      {/* 🏠 Delivery address section */}
      <h3 className="text-lg font-semibold mb-2">Delivery Address</h3>
      <div className="space-y-2 mb-4">
        <input
          type="text"
          placeholder="Full Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="State"
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Coupon input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Coupon code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          className="flex-1 p-2 border rounded text-green-700 font-bold"
        />
        <button onClick={applyCoupon} className="bg-amber-400 px-3 py-2 rounded">
          Apply
        </button>
      </div>

      <div className="mb-2 text-black font-bold">Items: {items.length}</div>
      <div className="mb-2 text-black font-bold">Subtotal: ₹{totalPrice.toFixed(2)}</div>
      {discount > 0 && (
        <div className="mb-2 text-green-600 font-bold">
          Discount ({appliedCoupon}): -₹{discount.toFixed(2)}
        </div>
      )}
      <div className="text-lg font-bold text-amber-600">Total: ₹{finalTotal.toFixed(2)}</div>

      <button
        onClick={placeOrder}
        className="mt-4 bg-amber-400 px-4 py-2 rounded-full"
      >
        Place Order (COD)
      </button>
    </div>
  );
}
