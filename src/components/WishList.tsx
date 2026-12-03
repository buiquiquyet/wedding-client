import { useCallback, useEffect, useState } from "react";
import { Heart, Loader2, MessageCircleHeart } from "lucide-react";
import { wishService, type Wish } from "../services/wish.service";
import { motion } from "framer-motion";

type WishListProps = {
  refreshKey?: number;
};

export default function WishList({ refreshKey = 0 }: WishListProps) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWishes = useCallback(async () => {
    try {
      setError("");

      const response = await wishService.getAll();
      setWishes(response.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Không thể tải danh sách lời chúc",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWishes();
  }, [fetchWishes, refreshKey]);

  return (
    <section className="mx-auto w-full max-w-[420px] px-5 pb-12">
      <div className="mb-5 text-center">
        <div className="mb-2 flex justify-center">
          <Heart className="h-6 w-6 fill-[#89936B] text-[#89936B]" />
        </div>

        <h2 className="font-serif text-2xl text-[#69744F]">
          Lời chúc yêu thương
        </h2>

        <p className="mt-2 text-sm text-[#999B89]">
          Những lời chúc thân thương dành cho chúng mình
        </p>
      </div>

      <div className="h-[380px] overflow-y-auto rounded-2xl border border-[#E8E5D9] bg-[#F8F7F1] p-3 shadow-sm">
        {loading ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-[#89936B]">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p className="text-sm">Đang tải lời chúc...</p>
          </div>
        ) : error ? (
          <div className="flex h-full items-center justify-center text-center text-sm text-red-400">
            {error}
          </div>
        ) : wishes.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <MessageCircleHeart className="mb-3 h-9 w-9 text-[#B6B99F]" />
            <p className="text-sm text-[#89936B]">Chưa có lời chúc nào.</p>
            <p className="mt-1 text-xs text-[#A8A894]">
              Hãy là người gửi lời chúc đầu tiên nhé!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {wishes.map((wish) => (
              <article
                key={wish._id}
                className="rounded-xl border border-[#EAE7DC] bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0F1E8]">
                      <Heart className="h-4 w-4 fill-[#89936B] text-[#89936B]" />
                    </div>

                    <p className="truncate text-sm font-semibold text-[#69744F]">
                      {wish.guestName || "Bạn"}
                    </p>
                  </div>

                  <span className="shrink-0 text-[10px] text-[#B0AE9E]">
                    {new Date(wish.createdAt).toLocaleDateString("vi-VN")}
                  </span>
                </div>

                <p className="whitespace-pre-wrap break-words text-sm leading-6 text-[#777767]">
                  {wish.message}
                </p>
              </article>
            ))}
          </div>
        )}
        <motion.img
          src={"/images/hoa-2.png"}
          alt=""
          className="pointer-events-none absolute bottom-[10%] right-[0%] z-20 w-[14%] max-w-[130px] object-contain drop-shadow-lg"
          initial={{ opacity: 0, x: 25, rotate: 8 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
        />
      </div>
      <p className="mt-3 text-center text-xs text-[#A8A894]">
        {wishes.length} lời chúc yêu thương
      </p>
    </section>
  );
}
