import React from "react";
import "./ManagerTeacher2.css";

function ManagerTeacher2() {
  return (
    <div className="teacher-container">
      {/* 사이드바 */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="sidebar-title">방과후 관리</div>
          <div className="divider"></div>
          <nav className="menu">
            <div className="menu-item">학생등록</div>
            <div className="menu-item active">선생님 등록</div>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="profile">
            <div className="circle"></div>
            <div className="profile-info">
              <p className="admin">관리자</p>
              <p className="email">sdh240208@sdh.hs.kr</p>
            </div>
          </div>
          <button className="logout">로그아웃</button>
        </div>
      </aside>

      {/* 메인 콘텐츠 */}
      <main className="main-content">
        <div className="main-header">
          <h2>선생님 목록</h2>
          <div className="header-buttons">
            <button className="btn-sub">선생님 등록</button>
            <button className="btn-main active">선생님 목록</button>
          </div>
        </div>

        {/* 검색 영역 */}
        <div className="search-container">
          <label className="search-label">검색</label>
          <input
            type="text"
            className="search-input"
            placeholder="선생님이름을 검색해주세요"
          />
        </div>

        {/* 테이블 영역 */}
        <div className="table-wrapper">
          <table className="teacher-table">
            <thead>
              <tr>
                <th>선생님 정보</th>
                <th>전화번호</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>김철수</td>
                <td>010-1111-1111</td>
                <td>
                  <button className="btn-reject">거절</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default ManagerTeacher2;
