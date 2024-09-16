import Tooltip, { TooltipProps } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";

const CustomTooltip = styled(({ className, title, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} title={title} arrow>
    <div>{props.children}</div>
  </Tooltip>
))(({ theme }) => ({
  tooltip: {
    backgroundColor: "transparent !important",
    color: "transparent !important",
    fontSize: "inherit",
    borderRadius: "inherit",
    padding: "0",
  },
  popper: {
    pointerEvents: "none",
  },
  arrow: {
    color: "transparent !important",
  },
}));

export default CustomTooltip;
