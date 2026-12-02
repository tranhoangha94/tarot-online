import React from 'react';

interface GuideViewProps {
  onStartSpread: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({ onStartSpread }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      <section className="bg-surface-container-lowest/80 backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-xl border border-outline-variant/25 space-y-3">
        <span className="font-label-md text-label-md uppercase tracking-widest text-tertiary block">
          Biểu Tượng Học &amp; Nghi Thức Trải Bài
        </span>
        <h2 className="font-headline-lg sm:font-headline-xl sm:text-headline-xl text-headline-lg text-primary">
          Hướng Dẫn Trải Bài 3 Lá Thời Không
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
          Trải bài 3 lá là cấu trúc cổ điển và cân bằng nhất trong Tarot, giúp soi chiếu dòng chảy nhân quả từ quá khứ, nắm bắt trọng tâm hiện tại và định hướng bước ngoặt tương lai.
        </p>
      </section>

      {/* 3 Positions */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-xl bg-surface-container-low p-6 border border-outline-variant/30 space-y-3">
          <div className="w-11 h-11 rounded-full bg-secondary-container/40 flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined text-[22px]">nightlight_round</span>
          </div>
          <span className="font-label-md text-label-md uppercase text-secondary block">
            Vị Trí I · Quá Khứ
          </span>
          <h3 className="font-headline-md text-headline-md text-primary">Cội Nguồn &amp; Dấu Ấn</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Phản ánh những sự kiện, niềm tin hoặc bài học tiền đề đã dẫn bạn tới tình huống hôm nay. Hiểu quá khứ giúp tháo gỡ nút thắt vô thức.
          </p>
        </div>

        <div className="rounded-xl bg-surface-container p-6 border border-primary/35 space-y-3 shadow-lg">
          <div className="w-11 h-11 rounded-full bg-primary/20 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[22px]">auto_awesome</span>
          </div>
          <span className="font-label-md text-label-md uppercase text-primary block">
            Vị Trí II · Hiện Tại
          </span>
          <h3 className="font-headline-md text-headline-md text-primary">Tâm Điểm Dẫn Lối</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Là lá bài trung tâm mạnh mẽ nhất — thể hiện trạng thái năng lượng hiện hành, nguồn lực đang có và thái độ cần thiết ngay lúc này.
          </p>
        </div>

        <div className="rounded-xl bg-surface-container-low p-6 border border-outline-variant/30 space-y-3">
          <div className="w-11 h-11 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary">
            <span className="material-symbols-outlined text-[22px]">flight_takeoff</span>
          </div>
          <span className="font-label-md text-label-md uppercase text-tertiary block">
            Vị Trí III · Tương Lai
          </span>
          <h3 className="font-headline-md text-headline-md text-primary">Hướng Mở Tiềm Năng</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Không phải định mệnh bất biến, mà là kết quả tự nhiên nhất nếu bạn giữ nguyên quỹ đạo hiện tại — đồng thời gợi ý cách chủ động chuyển hóa.
          </p>
        </div>
      </section>

      {/* 4 Elements */}
      <section className="rounded-xl bg-surface-container-low p-6 border border-outline-variant/25 space-y-5">
        <div>
          <h3 className="font-headline-md text-headline-md text-primary">
            Tứ Đại Nguyên Tố Trong Bộ Ẩn Chính
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            Mỗi lá bài mang rung động của một nguyên tố tự nhiên giúp bạn cảm nhận sắc thái năng lượng của cả trải bài.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'Lửa (Fire)',
              icon: 'local_fire_department',
              color: 'text-primary',
              desc: 'Ý chí, đam mê, hành động bứt phá và khát vọng sáng tạo.',
            },
            {
              title: 'Nước (Water)',
              icon: 'water_drop',
              color: 'text-secondary',
              desc: 'Cảm xúc sâu lắng, trực giác, tình yêu và sự chữa lành nội tâm.',
            },
            {
              title: 'Khí (Air)',
              icon: 'air',
              color: 'text-tertiary',
              desc: 'Tư duy minh mẫn, sự thật, giao tiếp và những bước ngoặt nhận thức.',
            },
            {
              title: 'Đất (Earth)',
              icon: 'landscape',
              color: 'text-primary-container',
              desc: 'Ổn định, tài chính, kỷ luật thực tế và thành quả hữu hình.',
            },
          ].map((el) => (
            <div key={el.title} className="p-4 rounded-xl bg-surface-container space-y-2">
              <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-[20px] ${el.color}`}>{el.icon}</span>
                <span className="font-title-lg text-[16px] text-on-surface">{el.title}</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{el.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={onStartSpread}
          className="px-8 py-3.5 rounded-full bg-gradient-to-r from-primary via-primary-container to-primary-fixed text-on-primary font-title-lg text-title-lg shadow-[0_0_24px_rgba(230,198,135,0.4)] hover:shadow-[0_0_32px_rgba(230,198,135,0.65)] transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[22px]">auto_awesome</span>
          <span>Bắt Đầu Trải Bài 3 Lá</span>
        </button>
      </div>
    </div>
  );
};
