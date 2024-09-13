import { styled } from "@mui/material/styles";
import { Container } from "@mui/material";

const CtCustomContainer = styled(Container)(({ theme }) => ({
  maxWidth: "lg",
  padding: theme.spacing(2),
  backgroundColor: "#f5f5f5",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
}));

export default CtCustomContainer;
