
export const formatShowFormat = (showFormat) => {
  const mapping = {
    TWO_D: "2D",
    THREE_D: "3D",
    IMAX: "IMAX",
    IMAX_3D: "IMAX 3D",
    FOUR_DX: "4DX"
  };

  return mapping[showFormat] ?? showFormat ?? "-";
};
