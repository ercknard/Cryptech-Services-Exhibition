"use client";
import React from "react";
import CtCustomSectionTitle from "@/ctlayouts/CtCustomSectionTitle";
import GitFeed from "@/components/GitFeed";
import GitFeedCommits from "@/components/GitFeedCommits";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const CustomTabPanel: React.FC<TabPanelProps> = ({
  children,
  value,
  index,
  ...other
}) => (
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

const BasicTabs: React.FC = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div
      id="feeds"
      className="relative mx-auto w-full max-w-7xl py-6 lg:px-0 !px-4"
    >
      <CtCustomSectionTitle>GitHub Feeds</CtCustomSectionTitle>
      <div className="text-lg -mt-3 mb-4 text-gray-500">
        Showing five (5) latest GitHub feeds.
      </div>
      <Box className="!px-0" sx={{ width: "100%" }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
          >
            <Tab
              label="Events"
              id="simple-tab-0"
              aria-controls="simple-tabpanel-0"
            />
            <Tab
              label="Commits"
              id="simple-tab-1"
              aria-controls="simple-tabpanel-1"
            />
            {/* <Tab label="Repositories" id="simple-tab-2" aria-controls="simple-tabpanel-2" /> */}
          </Tabs>
        </Box>
        <CustomTabPanel
          data-aos="fade"
          data-aos-duration="3000"
          data-aos-anchor-placement="top-bottom"
          value={value}
          index={0}
        >
          <GitFeed />
        </CustomTabPanel>
        <CustomTabPanel
          data-aos="fade"
          data-aos-duration="3000"
          data-aos-anchor-placement="top-bottom"
          value={value}
          index={1}
        >
          <GitFeedCommits />
        </CustomTabPanel>
        {/* <CustomTabPanel value={value} index={2}>
          <GitFeedRepos />
        </CustomTabPanel> */}
      </Box>
    </div>
  );
};

export default BasicTabs;
