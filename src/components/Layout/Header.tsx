import React, { useState, useEffect } from "react";
import { User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import useSaveStore from "../../store/useSaveStore";
import {
  Grid2,
  AppBar,
  Toolbar,
  Box,
  Typography,
  Stack,
  SwipeableDrawer,
} from "@mui/material";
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
      <Grid2 size={12} sx={{ width: "100%", margin: 0, padding: 0 }}>
        <AppBar
          position="fixed"
          p={3}
          sx={{
            top: 0,
            zIndex: (theme) => theme.zIndex.drawer + 1,
            width: "100%",
            margin: 0,
            padding: 0,
            backgroundColor: "black",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Toolbar sx={{ width: "100%" }}>
            <Stack direction="row" sx={{ flexGrow: 1 }} spacing={1.5}>
              <Box
                sx={{
                  width: "60px",
                  height: "30px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src="imgs/logo/logo_symbol3.png"
                  alt="logo"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </Box>
              <Typography variant="title-S" color="white">
                강사 센터
              </Typography>
            </Stack>
            <Stack
              sx={{
                display: {
                  xs: "none",
                  md: "flex",
                },
                justifyContent: "center",
                alignItems: "center",
              }}
              direction="row"
              spacing={2}
            >
              <Icon
                size={24}
                color="white"
                name="alarm_icon"
                onClick={handleAlarmClick}
              />
              <Icon
                size={24}
                color="white"
                name="person_icon"
                onClick={handleUserClick}
              />
            </Stack>
            <Box
              sx={{
                display: { xs: "flex", md: "none" },
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Icon
                size={24}
                color="white"
                name="hamburger_icon"
                onClick={() => setIsMenuOpen(true)}
              />
            </Box>
          </Toolbar>
        </AppBar>

        <Toolbar />
      </Grid2>

      <SwipeableDrawer
        anchor="right"
        open={isMenuOpen}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
        sx={{
          display: { xs: "block", md: "none" },
          width: "360px",
          height: "100vh",
          "MuiDrawer-root": {
            backgroundColor: "black",
          },
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: "360px",
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar sx={{ backgroundColor: "black" }} />
        <Sidebar />
      </SwipeableDrawer>
    </>
  );
};

export default Header;
