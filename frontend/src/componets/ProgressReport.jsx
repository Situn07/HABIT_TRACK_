import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  Box,
  LinearProgress,
} from "@mui/material";
import dayjs from "dayjs";

const ProgressReport = () => {
  const [weeklyProgress, setWeeklyProgress] = useState(0);
  const [monthlyProgress, setMonthlyProgress] = useState(0);

  useEffect(() => {
    const completed = JSON.parse(localStorage.getItem("completed")) || {};
    const habits = JSON.parse(localStorage.getItem("habits")) || [];

    // Filter sirf completed habits
    const completedNames = Object.keys(completed);

    // ✅ Weekly Progress
    const startOfWeek = dayjs().startOf("week");
    const endOfWeek = dayjs().endOf("week");

    const weeklyHabits = habits.filter((h) =>
      dayjs(h.date).isBetween(startOfWeek, endOfWeek, null, "[]")
    );

    const weeklyCompleted = weeklyHabits.filter(
      (h) => completed[h.name] === true
    );

    const weeklyPercent =
      weeklyHabits.length > 0
        ? Math.round((weeklyCompleted.length / weeklyHabits.length) * 100)
        : 0;

    // ✅ Monthly Progress
    const startOfMonth = dayjs().startOf("month");
    const endOfMonth = dayjs().endOf("month");

    const monthlyHabits = habits.filter((h) =>
      dayjs(h.date).isBetween(startOfMonth, endOfMonth, null, "[]")
    );

    const monthlyCompleted = monthlyHabits.filter(
      (h) => completed[h.name] === true
    );

    const monthlyPercent =
      monthlyHabits.length > 0
        ? Math.round((monthlyCompleted.length / monthlyHabits.length) * 100)
        : 0;

    setWeeklyProgress(weeklyPercent);
    setMonthlyProgress(monthlyPercent);
  }, []);

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card sx={{ p: 4, borderRadius: 3, boxShadow: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          📊 Progress Report
        </Typography>

        {/* Weekly Progress */}
        <Box sx={{ my: 3 }}>
          <Typography variant="h6">Weekly Progress</Typography>
          <LinearProgress
            variant="determinate"
            value={weeklyProgress}
            sx={{ height: 10, borderRadius: 5, mt: 1 }}
          />
          <Typography variant="body2" align="right" sx={{ mt: 1 }}>
            {weeklyProgress}% completed
          </Typography>
        </Box>

        {/* Monthly Progress */}
        <Box sx={{ my: 3 }}>
          <Typography variant="h6">Monthly Progress</Typography>
          <LinearProgress
            variant="determinate"
            value={monthlyProgress}
            sx={{ height: 10, borderRadius: 5, mt: 1 }}
          />
          <Typography variant="body2" align="right" sx={{ mt: 1 }}>
            {monthlyProgress}% completed
          </Typography>
        </Box>
      </Card>
    </Container>
  );
};

export default ProgressReport;
