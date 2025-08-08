import React, { useMemo, useState } from "react";
import ReactDOM from "react-dom/client";
import timelineItems from "./mocks/timelineItems.js";
import Lane from "./components/Lane";
import assignLanes from "./lib/utils/assignLanes.js";
import moment from "moment";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Box, Button } from "@mui/material";
import theme from "./theme/theme.js";

const colors = [
  "#FF5733",
  "#33FF57",
  "#3357FF",
  "#F1C40F",
  "#8E44AD",
  "#E67E22",
  "#2ECC71",
  "#3498DB",
];

function App() {
  const lanes = assignLanes(timelineItems);

  const visibleStart = moment("2021-02-05");
  const visibleEnd = moment("2021-05-15");
  const [zoomLevel, setZoomLevel] = useState(1);

  const rangeMs = useMemo(
    () => visibleEnd.diff(visibleStart, "millisecond"),
    [visibleStart, visibleEnd]
  );

  const dateToX = (date) => {
    const diffMs = moment(date).diff(visibleStart, "millisecond");
    const percent = diffMs / rangeMs;
    return percent * (6000 * zoomLevel);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box padding={"200px 100px 100px 100px"}>
        <Box
          style={{
            padding: "40px 20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <Box
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "60px",
              overflowY: "auto",
              height: "520px",
            }}
          >
            <Box
              style={{
                position: "relative",
              }}
            >
              <Box
                position="absolute"
                top="0"
                left="0"
                width="100%"
                height="500px"
              >
                <Box style={{ position: "relative", height: "50px" }}>
                  {new Array(visibleEnd.diff(visibleStart, "days"))
                    .fill(0)
                    .map((_, index) => {
                      const day = moment(visibleStart).add(index, "days");
                      const position = dateToX(day);
                      const width =
                        dateToX(moment(day).add(1, "days")) - position;
                      return (
                        <Box
                          style={{
                            position: "absolute",
                            left: dateToX(day),
                            width,
                            height: "500px",
                            textAlign: "center",
                            borderLeft: "1px solid #ccc",
                          }}
                          key={day}
                        >{`${day.format("MM-DD")}`}</Box>
                      );
                    })}
                </Box>
              </Box>
            </Box>
            <Box>
              {lanes.map((lane, index) => (
                <Box
                  key={index}
                  style={{
                    display: "flex",
                    position: "relative",
                    height: "50px",
                  }}
                >
                  {lane.map((item, index) => {
                    const position = dateToX(item.start);
                    const width = dateToX(item.end) - position;
                    return (
                      <Lane
                        color={colors[index]}
                        key={item.id}
                        lane={item}
                        position={position}
                        width={width}
                      />
                    );
                  })}
                </Box>
              ))}
            </Box>
          </Box>
          <Box style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
            <Button
              variant="outlined"
              onClick={() => setZoomLevel(zoomLevel + 0.1)}
            >
              Zoom Out
            </Button>
            <Button
              variant="outlined"
              onClick={() => setZoomLevel(zoomLevel - 0.1)}
            >
              Zoom In
            </Button>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
