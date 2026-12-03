import { useEffect, useState } from "react";
import {
  Search,
  Trash2,
  MessageCircleHeart,
  RefreshCw,
  CalendarDays,
  UserRound,
  Loader2,
} from "lucide-react";

import { wishService, type Wish } from "../../services/wish.service";

export default function WishManagement() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const loadWishes = async (keyword = "") => {
    try {
      setLoading(true);
      setError("");

      const response = await wishService.getAll(keyword);

      setWishes(response.data);
      setTotal(response.total ?? response.data.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể tải lời chúc");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadWishes(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Bạn có chắc chắn muốn xóa lời chúc này không?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await wishService.delete(id);

      setWishes((prev) => prev.filter((wish) => wish._id !== id));

      setTotal((prev) => Math.max(0, prev - 1));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Không thể xóa lời chúc");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <MessageCircleHeart className="h-6 w-6 text-[#8B9568]" />
              <h1 className="text-2xl font-semibold text-[#33382B]">
                Lời chúc từ khách mời
              </h1>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Quản lý những lời chúc dành cho cô dâu và chú rể.
            </p>
          </div>

          <button
            onClick={() => loadWishes(search)}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#D9DCCB] bg-white px-4 py-2.5 text-sm font-medium text-[#626B4D] transition hover:bg-[#F1F2EA] disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Làm mới
          </button>
        </div>

        {/* Statistic */}
        <div className="rounded-2xl border border-[#E7E5DC] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tổng số lời chúc</p>

              <p className="mt-2 text-3xl font-semibold text-[#626B4D]">
                {total}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F1F2EA] p-4">
              <MessageCircleHeart className="h-7 w-7 text-[#89936B]" />
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tên khách mời hoặc nội dung lời chúc..."
            className="w-full rounded-xl border border-[#E4E2D9] bg-white py-3 pl-12 pr-4 text-sm outline-none transition focus:border-[#929C73] focus:ring-2 focus:ring-[#929C73]/10"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
            <button
              onClick={() => loadWishes(search)}
              className="ml-2 font-semibold underline"
            >
              Thử lại
            </button>
          </div>
        )}

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-[#E7E5DC] bg-white shadow-sm">
          <div className="border-b border-[#EEECE5] px-5 py-4">
            <h2 className="font-semibold text-[#33382B]">Danh sách lời chúc</h2>
          </div>

          {loading ? (
            <div className="flex min-h-52 items-center justify-center gap-3 text-gray-500">
              <Loader2 className="h-5 w-5 animate-spin" />
              Đang tải lời chúc...
            </div>
          ) : wishes.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <MessageCircleHeart className="h-12 w-12 text-[#C5C9B4]" />

              <p className="mt-4 font-medium text-gray-700">
                Chưa có lời chúc nào
              </p>

              <p className="mt-1 text-sm text-gray-400">
                Lời chúc từ khách mời sẽ xuất hiện tại đây.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8F7F4] text-gray-500">
                    <tr>
                      <th className="px-5 py-4 font-medium">STT</th>
                      <th className="px-5 py-4 font-medium">Tên khách mời</th>
                      <th className="px-5 py-4 font-medium">Lời chúc</th>
                      <th className="px-5 py-4 font-medium">Thời gian</th>
                      <th className="px-5 py-4 text-right font-medium">
                        Thao tác
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#EEECE5]">
                    {wishes.map((wish, index) => (
                      <tr key={wish._id} className="hover:bg-[#FAFAF7]">
                        <td className="px-5 py-4 text-gray-400">{index + 1}</td>

                        <td className="px-5 py-4 font-medium text-[#454B39]">
                          {wish.guestName}
                        </td>

                        <td className="max-w-md whitespace-pre-wrap break-words px-5 py-4 leading-6 text-gray-600">
                          {wish.message}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                          {formatDate(wish.createdAt)}
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => handleDelete(wish._id)}
                            disabled={deletingId === wish._id}
                            title="Xóa lời chúc"
                            className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="divide-y divide-[#EEECE5] md:hidden">
                {wishes.map((wish) => (
                  <div key={wish._id} className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <UserRound className="h-4 w-4 shrink-0 text-[#89936B]" />
                        <p className="break-words font-semibold text-[#454B39]">
                          {wish.guestName}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDelete(wish._id)}
                        disabled={deletingId === wish._id}
                        className="shrink-0 rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="whitespace-pre-wrap break-words rounded-xl bg-[#F8F7F4] p-3 text-sm leading-6 text-gray-600">
                      {wish.message}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatDate(wish.createdAt)}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="text-right text-xs text-gray-400">
          Hiển thị {wishes.length} lời chúc
        </p>
      </div>
    </div>
  );
}
