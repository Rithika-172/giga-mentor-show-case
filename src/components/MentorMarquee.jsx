import React, { useState } from "react";
import { Box, Avatar, Typography, Link, Card } from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import mentors from "../data/mentors"; 

const scrollAnim = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const SectionWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: "#2D2C5A",
  padding: theme.spacing(4, 2),
  textAlign: "center",
  color: "#fff",
  overflow: "hidden",
}));

const ScrollTrack = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isPaused",
})(({ theme, isPaused }) => ({
  display: "flex",
  gap: theme.spacing(2),
  width: "max-content",
  animation: `${scrollAnim} 25s linear infinite`,
  animationPlayState: isPaused ? "paused" : "running",
}));


const MentorCard = styled(Card)(({ theme }) => ({
  width: 220,
  height: 320, 
  flex: "0 0 auto",
  padding: theme.spacing(2),
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-between",
  position: "relative",
  cursor: "pointer",
  transition: "transform 0.3s ease",
  "&:hover": {
    transform: "scale(1.05)",
  },
}));


const HoverDetails = styled(Box)(({ theme }) => ({
  opacity: 0,
  maxHeight: 0,
  overflow: "hidden",
  textAlign: "center",
  transition: "all 0.3s ease",
  "&.visible": {
    opacity: 1,
    maxHeight: "140px", 
  },
}));


const MentorMarquee = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  
  const scrollingMentors = [...mentors, ...mentors];

  return (
    <SectionWrapper>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Learning with Great Mentors
      </Typography>

      <Box sx={{ display: "flex", overflow: "hidden", width: "100%" }}>
        <ScrollTrack isPaused={hoveredIndex !== null}>
          {scrollingMentors.map((mentor, index) => (
            <MentorCard
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <Avatar
                src={mentor.image}
                sx={{
                  width: 100,
                  height: 100,
                  mb: 1,
                  border: "4px solid #2D2C5A",
                }}
              />
              <Typography variant="subtitle1" fontWeight={600}>
                {mentor.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {mentor.role}
              </Typography>

              <HoverDetails className={hoveredIndex === index ? "visible" : ""}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  {mentor.description}
                </Typography>
                <Link
                  href={mentor.linkedin}
                  target="_blank"
                  rel="noopener"
                  sx={{ mt: 1, display: "inline-block" }}
                >
                  View LinkedIn
                </Link>
              </HoverDetails>
            </MentorCard>
          ))}
        </ScrollTrack>
      </Box>
    </SectionWrapper>
  );
};

export default MentorMarquee;

