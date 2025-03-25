import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Footer from "../components/layout/Footer";
import { useNavigate } from "react-router-dom";
import {
  Grid2,
  Stack,
  Paper,
  InputBase,
  Pagination,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Icon } from "@/components";

const MainPage: React.FC = () => {
  const navigate = useNavigate();
  // 현재 페이지 상태 관리
  const [currentPage, setCurrentPage] = useState(0);

  // 관리자 유저 여부
  const isAdminUser = true;

  // 임시 공지사항 데이터
  const notices = Array.from({ length: 87 }, (_, index) => ({
    title: index + 1 + ". 공지사항 제목 ",
    date: "2024. 09. 29",
  }));

  const goToWriteNoticePage = () => {
    console.log("공지사항 작성 페이지로 이동");
    navigate("/admin/notice/new");
  };

  const maxLength = 10;

  return (
    <Grid2 container sx={{ width: "100%" }}>
      <Grid2
        size={{ xs: 12 }}
        sx={{ width: "fit-content", boxSizing: "border-box" }}
      >
        <Stack spacing={3} py={4} px={3}>
          <Typography color="white" variant="heading-L">
            안녕하세요,
            <br />
            지원자님.
          </Typography>
          <Typography color="white" variant="title-M">
            좌측 강연 · 강의를 눌러
            <br />
            기본정보를 작성해주세요.
          </Typography>
        </Stack>
      </Grid2>
      <Grid2 size={{ xs: 12, md: 6 }} sx={{ width: "100%" }}>
        <Paper
          components="form"
          sx={{
            p: "12px 16px",
            display: "flex",
            alignItems: "center",
            backgroundColor: "grey-3",
          }}
        >
          <InputBase
            sx={{ p: 0, ml: 1, flex: 1, color: "white" }}
            placeholder="검색어를 입력해주세요."
            inputProps={{ "aria-label": "검색어를 입력해주세요." }}
          />
          <IconButton type="button" sx={{ p: "10px" }} aria-label="search">
            <Icon size={24} name="search_icon" />
          </IconButton>
        </Paper>
        <List>
          {notices
            .slice((currentPage - 1) * 10, currentPage * 10)
            .map((notice, index) => (
              <ListItem
                secondaryAction={
                  <Typography variant="body-L" color="grey-1">
                    {notice.date}
                  </Typography>
                }
              >
                <ListItemText
                  primary={
                    <Typography variant="title-XS" color="white">
                      {notice.title}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
        </List>
        {isAdminUser && (
          <div className="flex flex-row justify-end">
            <button
              className="bg-blue-1 py-[13px] px-[30px] title-XS text-white-100 rounded-[10px] w-[200px] h-[50px]"
              onClick={goToWriteNoticePage}
            >
              공지사항 작성
            </button>
          </div>
        )}
        <Pagination
          count={Math.ceil(notices.length / maxLength)}
          page={currentPage}
          onChange={(e, value) => setCurrentPage(value)}
        />
      </Grid2>
    </Grid2>
  );
};

export default MainPage;
