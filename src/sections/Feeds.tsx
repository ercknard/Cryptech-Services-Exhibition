"use client";
import React from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import GitFeed from "@/components/GitFeed";
import GitFeedCommits from "@/components/GitFeedCommits";
import GitFeedRepos from "@/components/GitFeedRepos";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  {
    return (
      <div
        id="feeds"
        className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4"
      >
        <CtCustomSectionTitle>GitHub Feeds</CtCustomSectionTitle>
        <div className="text-lg -mt-3 mb-4 text-gray-500">
          Showing five (5) latest github feeds.
        </div>
        <Box className="!px-0" sx={{ width: "100%" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
            >
              <Tab label="Events" {...a11yProps(0)} />
              <Tab label="Commits" {...a11yProps(1)} />
              {/* <Tab label="Repositories" {...a11yProps(3)} /> */}
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <GitFeed />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <GitFeedCommits />
          </CustomTabPanel>
          {/* <CustomTabPanel value={value} index={3}>
            <GitFeedRepos />
          </CustomTabPanel> */}
        </Box>
      </div>
    );
  }
}
