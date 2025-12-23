"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import {
  Package,
  Clock,
  Truck,
  CheckCircle,
  MapPin,
  CreditCard,
  Calendar,
  Hash,
} from "lucide-react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const { backendUrl } = useContext(ShopContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(backendUrl + "/api/order/userorders", {
          headers: { token: localStorage.getItem("token") || "" },
        });
        if (res.data.success) {
          setOrders(res.data.data);
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case "Order Placed":
        return <Clock className="w-4 h-4" />;
      case "Shipped":
        return <Truck className="w-4 h-4" />;
      case "Delivered":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "Order Placed":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Shipped":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Delivered":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      default:
        return "bg-gray-50 text-gray-600 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-600 mx-auto"></div>
          <p className="text-slate-600 font-medium">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3 text-balance">
            Order History
          </h1>
          <p className="text-slate-600 text-lg">
            Track and manage all your orders in one place
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
            <Package className="w-16 h-16 text-slate-300 mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              No orders yet
            </h3>
            <p className="text-slate-600 mb-6">
              When you place your first order, it will appear here.
            </p>
            <button className="bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                {/* Order Header */}
                <div className="bg-slate-50 px-8 py-6 border-b border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Hash className="w-5 h-5 text-slate-500" />
                      <h2 className="text-xl font-semibold text-slate-900">
                        Order #{order._id.toUpperCase()}
                      </h2>
                    </div>
                    <div
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border font-medium text-sm ${getStatusStyles(
                        order.status
                      )}`}
                    >
                      {getStatusIcon(order.status)}
                      {order.status}
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-slate-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                          Total Amount
                        </p>
                        <p className="text-2xl font-bold text-slate-900">
                          PKR{order.amount.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-slate-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                          Payment Method
                        </p>
                        <p className="text-lg font-semibold text-slate-900">
                          {order.paymentMethod}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-slate-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                          Order Date
                        </p>
                        <p className="text-lg font-semibold text-slate-900">
                          {new Date(order.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="w-5 h-5 text-slate-500" />
                      <h3 className="text-lg font-semibold text-slate-900">
                        Delivery Address
                      </h3>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4">
                      <p className="text-slate-900 font-medium">
                        {order.address.firstName} {order.address.lastName}
                      </p>
                      <p className="text-slate-600 mt-1">
                        {order.address.address}
                      </p>
                      <p className="text-slate-600">
                        Phone: {order.address.phone}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Package className="w-5 h-5 text-slate-500" />
                      <h3 className="text-lg font-semibold text-slate-900">
                        Items Ordered ({order.items.length})
                      </h3>
                    </div>
                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                        >
                          <div className="flex-1">
                            <p className="font-medium text-slate-900">
                              {item.name || "Product"}
                            </p>
                            <div className="flex items-center gap-4 mt-1 text-sm text-slate-600">
                              <span>Size: {item.size}</span>
                              <span className="flex justify-center items-center gap-4">
                                Colour:
                                <span
                                  className="w-5 h-5 inline-block rounded-full border border-gray-200"
                                  style={{ backgroundColor: item.colour }}
                                ></span>
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-slate-900">
                              Qty: {item.qty}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
