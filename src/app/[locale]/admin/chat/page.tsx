"use client";

import { useTranslations } from "next-intl";
import PageHeader from "@/components/layout/PageHeader";
import { MessageCircle } from "lucide-react";

type Message = {
  id: number;
  name: string;
  phone: string;
  message: string;
  time: string;
};

const MOCK_MESSAGES: Message[] = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    phone: "0901234567",
    message: "Cho mình hỏi lịch học bằng B1?",
    time: "10:15"
  },
  {
    id: 2,
    name: "Trần Thị B",
    phone: "0987654321",
    message: "Học phí khóa A1 bao nhiêu?",
    time: "09:42"
  },
  {
    id: 3,
    name: "Lê Văn C",
    phone: "0912345678",
    message: "Có lớp học cuối tuần không?",
    time: "Hôm qua"
  }
];

export default function ChatPage() {
  const t = useTranslations("Chat");

  return (
    <div>
      <PageHeader title={t("title")} breadcrumb={t("breadcrumb")} />

      <div className="panel mt-4 overflow-hidden">
        {MOCK_MESSAGES.map((m) => (
          <div
            key={m.id}
            className="flex items-start gap-3 px-4 py-3 border-b border-white/10 hover:bg-white/5"
          >
            <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-white/70" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold text-white/90 truncate">
                  {m.name}
                </div>
                <div className="text-xs text-white/50 shrink-0">
                  {m.time}
                </div>
              </div>

              <div className="text-xs text-white/60">
                {m.phone}
              </div>

              <div className="text-sm text-white/80 mt-1 truncate">
                {m.message}
              </div>
            </div>
          </div>
        ))}

        {MOCK_MESSAGES.length === 0 && (
          <div className="px-4 py-8 text-center text-white/60 text-sm">
            {t("empty")}
          </div>
        )}
      </div>
    </div>
  );
}
