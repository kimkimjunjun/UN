import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { Grid2 } from "@mui/material";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event &&
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }

      setIsMenuOpen(open);
    };

  return (
    <>
      <Grid2 container size={12}>
        <Header
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          toggleDrawer={toggleDrawer}
        />
        <Grid2 container size={12}>
          <Grid2
            component="aside"
            sx={{
              display: { xs: "none", md: "block" },
              width: "360px",
              height: "full-content",
            }}
          >
            <Sidebar />
          </Grid2>
          {children}
        </Grid2>
        <Footer />
      </Grid2>
    </>
  );
};

export default Layout;
