import React from "react";
import { Box, Button, Grid2, Stack, Typography } from "@mui/material";

const Footer: React.FC = () => {
  const gotoCreatorTermsOfUse = () => {
    console.log("크리에이터 이용 약관");
  };
  const gotoPartnerships = () => {
    console.log("제휴 및 대외 협력");
  };

  return (
    <Grid2 container size={12} sx={{ backgroundColor: "grey-3" }} py={5}>
      <Stack
        direction="row"
        p={3}
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Box
          sx={{
            width: "146px",
            height: "23px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <img
            src="imgs/logo/logo_symbol2.png"
            alt="logo2"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </Box>
        <Stack direction="row" spacing={3}>
          <Button sx={{ padding: 0 }} onClick={gotoCreatorTermsOfUse}>
            <Typography variant="title-XS" color="#828282">
              크리에이터 이용 약관
            </Typography>
          </Button>
          <Button sx={{ padding: 0 }} onClick={gotoPartnerships}>
            <Typography variant="title-XS" color="#828282">
              제휴 및 대외 협력
            </Typography>
          </Button>
        </Stack>
      </Stack>
      <Grid2 size={12} py={1.5} px={3}>
        <Stack direction="column" spacing={1}>
          <Stack direction="row" spacing={2}>
            <Typography variant="body-S" color="grey-2">
              주식회사 000000
            </Typography>
            <Typography variant="body-S" color="grey-2">
              대표 000
            </Typography>
            <Typography variant="body-S" color="grey-2">
              주소가 들어갑니다 주소를 넣어주세요.
            </Typography>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Typography variant="body-S" color="grey-2">
              대표전화 : 대표전화번호가 들어갑니다
            </Typography>
            <Typography variant="body-S" color="grey-2">
              이메일 : 이메일 주소가 들어갑니다
            </Typography>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Typography variant="body-S" color="grey-2">
              사업자등록번호 : 사업자 등록번호가들어갑니다
            </Typography>
            <Typography variant="body-S" color="grey-2">
              통신판매업신고 : 통신판매업신고번호가 들어갑니다
            </Typography>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Typography variant="body-S" color="grey-2">
              ©Un:Retired All rights reserved.
            </Typography>
          </Stack>
        </Stack>
      </Grid2>
    </Grid2>
  );
};

export default Footer;
