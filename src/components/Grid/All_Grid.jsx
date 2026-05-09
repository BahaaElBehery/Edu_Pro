import React from "react";
import Grid from "./Grid";

const All_Grid = () => {
  return (
    <div className="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-5 mt-10">
      <Grid />
      <Grid />
      <Grid />
      <Grid />
    </div>
  );
};

export default All_Grid;
