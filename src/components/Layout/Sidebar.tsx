import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import NotSaveModal from "../Modal/NotSaveModal";
import useSaveStore from "../../store/useSaveStore";
import { List, ListItemButton, Typography, Box } from "@mui/material";
import Icon from "../Icon";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState("");
  const [isNotSaveModalOpen, setIsNotSaveModalOpen] = useState(false);
  const [nextMenu, setNextMenu] = useState<string | null>(null);
  const { isSaved } = useSaveStore();

  const handleMenuClick = (menu: string) => {
    if (!isSaved) {
      setNextMenu(menu);
      setIsNotSaveModalOpen(true);
    } else {
      setActiveMenu(menu);
      navigate(`/${menu}`);
    }
  };

  const handleConfirmMenuChange = () => {
    if (nextMenu) {
      setActiveMenu(nextMenu);
      navigate(`/${nextMenu}`);
      setNextMenu(null);
    }
    setIsNotSaveModalOpen(false);
  };

  useEffect(() => {
    const path = location.pathname.split("/")[1];
    setActiveMenu(path);
  }, [location.pathname]);

  const getMenuStyle = (menu: string) => {
    return {
      backgroundColor: activeMenu === menu ? "blue-2" : "transparent",
      "&.Mui-selected": {
        backgroundColor: "blue-2",
        "&:hover": {
          backgroundColor: "#3348CBE6",
        },
      },
      "&:hover": {
        backgroundColor: "transparent",
      },
    };
  };

  return (
    <>
      <List
        component="nav"
        aria-label="main mailbox folders"
        sx={{ backgroundColor: "black", height: "100%" }}
      >
        <ListItemButton
          selected={activeMenu === "main"}
          onClick={() => handleMenuClick("main")}
          sx={getMenuStyle("main")}
        >
          <Typography variant="title-XS" color="white">
            메인 페이지
          </Typography>
        </ListItemButton>
        <Box sx={{ height: "49px" }} />
        <ListItemButton
          selected={activeMenu === "lecture"}
          onClick={() => handleMenuClick("lecture")}
          secondaryAction={<Icon size={20} name="right_arrow_icon" />}
          sx={getMenuStyle("lecture")}
        >
          <Typography variant="title-XS" color="white">
            강연 강의
          </Typography>
        </ListItemButton>
        <ListItemButton
          selected={activeMenu === "performance"}
          onClick={() => handleMenuClick("performance")}
          secondaryAction={<Icon size={20} name="right_arrow_icon" />}
          sx={getMenuStyle("performance")}
        >
          <Typography variant="title-XS" color="white">
            성과 분석(준비중)
          </Typography>
        </ListItemButton>
        <ListItemButton
          selected={activeMenu === "invite"}
          onClick={() => handleMenuClick("invite")}
          secondaryAction={<Icon size={20} name="right_arrow_icon" />}
          sx={getMenuStyle("invite")}
        >
          <Typography variant="title-XS" color="white">
            Un:retired 초대
          </Typography>
        </ListItemButton>
        <Box sx={{ height: "49px" }} />
        <ListItemButton
          selected={activeMenu === "request-file-history"}
          onClick={() => handleMenuClick("request-file-history")}
          secondaryAction={<Icon size={20} name="right_arrow_icon" />}
          sx={getMenuStyle("request-file-history")}
        >
          <Typography variant="title-XS" color="white">
            파일 요청 내역
          </Typography>
        </ListItemButton>
        <ListItemButton
          selected={activeMenu === "purchase-delivery"}
          onClick={() => handleMenuClick("purchase-delivery")}
          secondaryAction={<Icon size={20} name="right_arrow_icon" />}
          sx={getMenuStyle("purchase-delivery")}
        >
          <Typography variant="title-XS" color="white">
            주문 및 배송 (준비중)
          </Typography>
        </ListItemButton>
        <ListItemButton
          selected={activeMenu === "class-settlement"}
          onClick={() => handleMenuClick("class-settlement")}
          secondaryAction={<Icon size={20} name="right_arrow_icon" />}
          sx={getMenuStyle("class-settlement")}
        >
          <Typography variant="title-XS" color="white">
            클래스 정산 (준비중)
          </Typography>
        </ListItemButton>
        <Box sx={{ height: "49px" }} />
        <ListItemButton
          selected={activeMenu === "teacher-customer-center"}
          onClick={() => handleMenuClick("teacher-customer-center")}
          secondaryAction={<Icon size={20} name="right_arrow_icon" />}
          sx={getMenuStyle("teacher-customer-center")}
        >
          <Typography variant="title-XS" color="white">
            강사 고객 센터
          </Typography>
        </ListItemButton>
        <ListItemButton
          selected={activeMenu === "admin"}
          onClick={() => handleMenuClick("admin")}
          secondaryAction={<Icon size={20} name="right_arrow_icon" />}
          sx={getMenuStyle("admin")}
        >
          <Typography variant="title-XS" color="white">
            관리자 페이지
          </Typography>
        </ListItemButton>
      </List>
      <NotSaveModal
        isOpen={isNotSaveModalOpen}
        onClose={() => setIsNotSaveModalOpen(false)}
        onConfirm={handleConfirmMenuChange}
      />
    </>
  );
};

export default Sidebar;
