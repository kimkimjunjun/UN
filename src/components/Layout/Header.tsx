import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useSaveStore from "../../store/useSaveStore";
import Icon from "../Icon";
import Sidebar from "./Sidebar";

const Header: React.FC = ({ isMenuOpen, setIsMenuOpen, toggleDrawer }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAlarmActive, setIsAlarmActive] = useState(false);
  const [isUserActive, setIsUserActive] = useState(false);
  const [activeMenu, setActiveMenu] = useState("");
  const [isNotSaveModalOpen, setIsNotSaveModalOpen] = useState(false);
  const [nextMenu, setNextMenu] = useState<string | null>(null);
  const { isSaved } = useSaveStore();

  const handleAlarmClick = () => {
    setIsAlarmActive(!isAlarmActive);
    if (location.pathname !== "/alarm") {
      navigate("/alarm");
    } else {
      navigate("/main");
    }
  };

  const handleUserClick = () => {
    setIsUserActive(!isUserActive);
    if (location.pathname !== "/mypage") {
      navigate("/mypage");
    } else {
      navigate("/main");
    }
  };

  // 페이지가 /alarm일 때 자동으로 알람 활성화
  useEffect(() => {
    setIsAlarmActive(location.pathname === "/alarm");
  }, [location.pathname]);

  useEffect(() => {
    const path = location.pathname.split("/")[1];
    setActiveMenu(path);
  }, [location.pathname]);

  return (
    <>
      <div className="flex flex-col w-full h-screen bg-white">
        <header className="flex items-center justify-between p-4 bg-white shadow-md">
          <div className="flex items-center gap-2">
            <Icon
              icon="menu"
              onClick={toggleDrawer}
              className="cursor-pointer"
            />
            <h1 className="text-2xl font-bold">Header</h1>
          </div>
          <div className="flex items-center gap-4">
            <Icon
              icon={isAlarmActive ? "alarm-active" : "alarm"}
              onClick={handleAlarmClick}
              className={`cursor-pointer ${
                isAlarmActive ? "text-blue-500" : ""
              }`}
            />
            <Icon
              icon={isUserActive ? "user-active" : "user"}
              onClick={handleUserClick}
              className={`cursor-pointer ${
                isUserActive ? "text-blue-500" : ""
              }`}
            />
          </div>
        </header>
        <Sidebar isOpen={isMenuOpen} toggleDrawer={toggleDrawer} />
      </div>
      <div className="flex-grow p-4 bg-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Main Content</h2>
          <button
            onClick={() => {
              if (isSaved) {
                navigate("/save");
              } else {
                setIsNotSaveModalOpen(true);
              }
            }}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Save
          </button>
        </div>
        {/* Main content goes here */}
        <div className="p-4 bg-white rounded shadow-md">
          <p>This is the main content area.</p>
        </div>
        {/* Not Save Modal */}
        {isNotSaveModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-4 rounded shadow-md">
              <h3 className="text-lg font-bold">Warning</h3>
              <p>You have unsaved changes. Do you want to proceed?</p>
              <div className="flex justify-end mt-4">
                <button
                  onClick={() => setIsNotSaveModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded mr-2"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setIsNotSaveModalOpen(false);
                    navigate("/save");
                  }}
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                  Proceed
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Header;
