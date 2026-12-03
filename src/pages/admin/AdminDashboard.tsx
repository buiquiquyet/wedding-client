import { useState } from "react";
import { Users, MessageCircleHeart, Heart } from "lucide-react";

import GuestManagement from "./GuestManagement";
import WishManagement from "./WishManagement";

type AdminTab = "guests" | "wishes";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("guests");

  return (
    <div className="min-h-screen bg-[#F8F7F4]">
      {/* Admin Header */}
      <header className="border-b border-[#E7E5DC] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1F2EA]">
              <Heart className="h-6 w-6 fill-[#89936B] text-[#89936B]" />
            </div>

            <div>
              <h1 className="text-xl font-semibold text-[#454B39]">
                Wedding Admin
              </h1>
              <p className="text-xs text-[#999B89]">
                Quản lý thiệp cưới và khách mời
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6 flex gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab("guests")}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition ${
                activeTab === "guests"
                  ? "bg-[#78845C] text-white shadow-sm"
                  : "bg-[#F5F5EF] text-[#777D65] hover:bg-[#EDEFE4]"
              }`}
            >
              <Users className="h-4 w-4" />
              Quản lý khách mời
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("wishes")}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition ${
                activeTab === "wishes"
                  ? "bg-[#78845C] text-white shadow-sm"
                  : "bg-[#F5F5EF] text-[#777D65] hover:bg-[#EDEFE4]"
              }`}
            >
              <MessageCircleHeart className="h-4 w-4" />
              Lời chúc từ khách mời
            </button>
          </div>
        </div>
      </header>

      {/* Tab Content */}
      <main>
        {activeTab === "guests" && <GuestManagement />}
        {activeTab === "wishes" && <WishManagement />}
      </main>
    </div>
  );
}
