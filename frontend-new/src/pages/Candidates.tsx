import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/candidates.css";

interface Candidate {
    id: number;
    name: string;
    position: string;
    description: string;
    avatar: string;
    votes: number;
}

const Candidates: React.FC = () => {
    const navigate = useNavigate();

    // Dữ liệu mẫu ứng viên cho một cuộc bầu cử cụ thể
    const [candidates] = useState<Candidate[]>([
        {
            id: 1,
            name: "Trần Thị B",
            position: "Chủ tịch Hội sinh viên",
            description: "Cam kết xây dựng môi trường học tập năng động và hỗ trợ sinh viên khởi nghiệp.",
            avatar: "https://i.pravatar.cc/150?u=1",
            votes: 120
        },
        {
            id: 2,
            name: "Lê Văn C",
            position: "Chủ tịch Hội sinh viên",
            description: "Tập trung vào việc cải thiện cơ sở vật chất và các hoạt động ngoại khóa.",
            avatar: "https://i.pravatar.cc/150?u=2",
            votes: 95
        },
        {
            id: 3,
            name: "Phạm Minh D",
            position: "Chủ tịch Hội sinh viên",
            description: "Thúc đẩy các chương trình tình nguyện và kết nối doanh nghiệp.",
            avatar: "https://i.pravatar.cc/150?u=3",
            votes: 110
        }
    ]);

    const handleVote = (name: string) => {
        const confirmVote = window.confirm(`Bạn có chắc chắn muốn bầu chọn cho ${name}?`);
        if (confirmVote) {
            alert("Cảm ơn bạn đã thực hiện quyền biểu quyết!");
            navigate("/elections");
        }
    };

    return (
        <div className="candidates-container">

            <main className="candidates-main">
                <div className="back-link" onClick={() => navigate("/elections")}>
                    ← Quay lại danh sách bầu cử
                </div>

                <div className="election-info">
                    <h1>Ứng viên: Bầu cử Ban chấp hành 2026</h1>
                    <p>Mỗi cử tri chỉ được chọn duy nhất 01 ứng viên cho vị trí này.</p>
                </div>

                <div className="candidates-grid">
                    {candidates.map((candidate) => (
                        <div key={candidate.id} className="candidate-card">
                            <div className="candidate-avatar">
                                <img src={candidate.avatar} alt={candidate.name} />
                            </div>
                            <div className="candidate-info">
                                <h3>{candidate.name}</h3>
                                <span className="position-tag">{candidate.position}</span>
                                <p className="candidate-desc">{candidate.description}</p>

                                <div className="candidate-stats">
                                    <span>📊 {candidate.votes} phiếu hiện tại</span>
                                </div>

                                <button
                                    className="btn-vote-now"
                                    onClick={() => handleVote(candidate.name)}
                                >
                                    Bình chọn ngay
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Candidates;