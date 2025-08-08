import { useEffect, useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import {TextField, Box} from "@mui/material/";

const Lane = ({ lane, position, width, color }) => {
  const minWidth = lane.name.length * 8.5 + 26;
  const size = Math.max(width, minWidth);
  const [zIndex, setZIndex] = useState(1);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(lane.name);

  return (
    <Box
      onMouseEnter={() => setZIndex(10)}
      onMouseLeave={() => setZIndex(1)}
      style={{
        position: "absolute",
        left: position,
        width: size,
        backgroundColor: "#e0e0e0",
        padding: "5px",
        borderRadius: "3px",
        backgroundColor: color || "#ccc",
        zIndex,
        minHeight: "30px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Box style={{ position: "relative", height: "100%", width: "100%" }}>
        {isEditing ? (
          <TextField value={name} size="small" onChange={(e) => setName(e.target.value)} />
        ) : (
          lane.name
        )}
        {isEditing ? (
          <SaveIcon
            style={{
              position: "absolute",
              color: "#eee",
              right: "5px",
              top: "9px",
              transform: "translateY(-50%)",
              cursor: "pointer",
            }}
            onClick={() => {
              lane.name = name;
              setIsEditing(false);
            }}
          />
        ) : (
          <EditIcon
            style={{
              position: "absolute",
              color: "#eee",
              right: "5px",
              top: "9px",
              transform: "translateY(-50%)",
              cursor: "pointer",
            }}
            onClick={() => setIsEditing(!isEditing)}
          />
        )}
        {zIndex !== 1 && (
          <Box
            style={{
              fontSize: "14px",
              color: "#555",
              position: "absolute",
              top: "100%",
              left: 0,
              backgroundColor: "#fff",
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "3px",
            }}
          >
            {lane.start}
            {lane.end !== lane.start ? ` - ${lane.end}` : ""}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Lane;
