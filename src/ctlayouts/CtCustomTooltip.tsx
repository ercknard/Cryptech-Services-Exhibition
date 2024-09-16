import Tooltip from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";

const CtCustomTooltip = styled(Tooltip)(({ theme }) => ({
  ".MuiTooltip-tooltip": {
    backgroundColor: theme.palette.info.main,
    color: theme.palette.common.white,
    fontSize: theme.typography.pxToRem(14),
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(1),
  },
}));

export default CtCustomTooltip;
