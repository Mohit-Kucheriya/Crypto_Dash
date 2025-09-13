import { FadeLoader } from "react-spinners";

const override = {
  margin: "0 auto",
};

export default function Loader({ color = "#161b22", size = 30 }) {
  return (
    <div className="loading">
      <FadeLoader size={size} color={color} cssOverride={override} />
    </div>
  );
}
