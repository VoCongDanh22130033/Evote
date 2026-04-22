import React, { useState } from "react";
import "../assets/css/elections.css";

interface Election {
    id: number;
    title: string;
    description: string;
    status: "Ongoing" | "Upcoming" | "Ended";
    endDate: string;
    image: string;
}

const Elections: React.FC = () => {
    // Dữ liệu mẫu (Sau này sẽ gọi từ API)
    const [elections] = useState<Election[]>([
        {
            id: 1,
            title: "Bầu cử Ban chấp hành 2026",
            description: "Bình chọn những gương mặt tiêu biểu để dẫn dắt tổ chức trong nhiệm kỳ mới.",
            status: "Ongoing",
            endDate: "20/04/2026",
            image: "https://images.unsplash.com/photo-1540910419892-4a39d20b2944?q=80&w=500"
        },
        {
            id: 2,
            title: "Cuộc thi Ý tưởng Sáng tạo",
            description: "Bỏ phiếu cho dự án xuất sắc nhất trong cuộc thi khởi nghiệp năm nay.",
            status: "Upcoming",
            endDate: "01/05/2026",
            image: "https://images.unsplash.com/photo-1454165833767-027ffea9e778?q=80&w=500"
        },
        {
            id: 3,
            title: "Bầu chọn Nhân viên xuất sắc",
            description: "Ghi nhận những đóng góp tích cực của các thành viên trong tháng 3.",
            status: "Ended",
            endDate: "31/03/2026",
            image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=500"
        }
    ]);

    return (
        <div className="elections-container">

            <main className="elections-main">
                <div className="elections-header">
                    <h1>Danh sách cuộc bầu cử</h1>
                    <p>Hãy chọn một cuộc bầu cử để thực hiện quyền bỏ phiếu của bạn.</p>
                </div>

                <div className="filter-bar">
                    <button className="active">Tất cả</button>
                    <button>Đang diễn ra</button>
                    <button>Sắp tới</button>
                    <button>Đã kết thúc</button>
                </div>

                <div className="election-grid">
                    {elections.map((item) => (
                        <div key={item.id} className={`election-card ${item.status.toLowerCase()}`}>
                            <div className="card-image" style={{ backgroundImage: `url(${item.image})` }}>
                                <span className={`status-tag ${item.status.toLowerCase()}`}>
                                    {item.status === "Ongoing" ? "Đang diễn ra" :
                                        item.status === "Upcoming" ? "Sắp tới" : "Đã kết thúc"}
                                </span>
                            </div>
                            <div className="card-body">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <div className="card-footer">
                                    <span className="end-date">Hết hạn: {item.endDate}</span>
                                    <button
                                        className="vote-btn"
                                        disabled={item.status !== "Ongoing"}
                                    >
                                        {item.status === "Ongoing" ? "Bỏ phiếu ngay" : "Xem chi tiết"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Elections;