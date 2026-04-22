import React from "react";
import "../assets/css/profile.css";

const Profile: React.FC = () => {
    // Giả lập dữ liệu user (Sau này sẽ lấy từ BE hoặc Context)
    const user = {
        fullName: "Nguyễn Văn A",
        username: "vanna_evoting",
        email: "vanna@example.com",
        role: "Voter",
        joinDate: "15/04/2024",
        votedCount: 5
    };

    return (
        <div className="profile-container">

            <main className="profile-main">
                <div className="profile-card">
                    {/* Header Profile: Avatar & Tên */}
                    <div className="profile-header">
                        <div className="avatar-circle">
                            {user.fullName.charAt(0)}
                        </div>
                        <div className="user-intro">
                            <h2>{user.fullName}</h2>
                            <p className="role-badge">{user.role}</p>
                        </div>
                    </div>

                    {/* Nội dung chi tiết */}
                    <div className="profile-content">
                        <div className="info-section">
                            <h3>Thông tin cá nhân</h3>
                            <div className="info-grid">
                                <div className="info-item">
                                    <label>Username</label>
                                    <p>{user.username}</p>
                                </div>
                                <div className="info-item">
                                    <label>Email</label>
                                    <p>{user.email}</p>
                                </div>
                                <div className="info-item">
                                    <label>Ngày tham gia</label>
                                    <p>{user.joinDate}</p>
                                </div>
                                <div className="info-item">
                                    <label>Số lần đã biểu quyết</label>
                                    <p>{user.votedCount} cuộc bầu cử</p>
                                </div>
                            </div>
                        </div>

                        <div className="action-section">
                            <button className="edit-btn">Chỉnh sửa hồ sơ</button>
                            <button className="logout-btn">Đăng xuất</button>
                        </div>
                    </div>
                </div>

                {/* Phần lịch sử bỏ phiếu gần đây */}
                <div className="activity-section">
                    <h3>Hoạt động gần đây</h3>
                    <ul className="activity-list">
                        <li>
                            <span className="dot"></span>
                            <p>Đã bình chọn cho <b>"Bầu cử Ban chấp hành 2026"</b></p>
                            <span className="time">2 ngày trước</span>
                        </li>
                        <li>
                            <span className="dot"></span>
                            <p>Đã thay đổi mật khẩu tài khoản</p>
                            <span className="time">1 tuần trước</span>
                        </li>
                    </ul>
                </div>
            </main>
        </div>
    );
};

export default Profile;