import { LoaderCircle } from "lucide-react";

const Spinner = ({ size = 20 }) => {
  return (
    <LoaderCircle
      size={size}
      className="animate-spin"
    />
  );
};

export default Spinner;