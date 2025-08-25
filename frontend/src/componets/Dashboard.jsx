import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  Checkbox,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
} from "@mui/material";
import dayjs from "dayjs";

const Dashboard = () => {
  const [habits, setHabits] = useState([]);
  const [completed, setCompleted] = useState({}); // ✅ habit complete status store

  // load habits + completed data from localStorage
  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem("habits")) || [];
    const savedCompleted = JSON.parse(localStorage.getItem("completed")) || {};

    // filter only today's habits
    const today = dayjs().format("DD/MM/YYYY");
    const todaysHabits = savedHabits.filter(
      (h) => dayjs(h.date).format("DD/MM/YYYY") === today
    );

    setHabits(todaysHabits);
    setCompleted(savedCompleted);
  }, []);

  // handle checkbox click
  const handleCheck = (habitName) => {
    const updatedCompleted = {
      ...completed,
      [habitName]: true, // ✅ ek baar checked hone ke baad hamesha true rahega
    };
    setCompleted(updatedCompleted);
    localStorage.setItem("completed", JSON.stringify(updatedCompleted));
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card sx={{ p: 3, borderRadius: 3, boxShadow: 4 }}>
        <Typography variant="h4" gutterBottom align="center">
          📅 Today's Habits
        </Typography>

        {habits.length === 0 ? (
          <Typography align="center">No habits for today.</Typography>
        ) : (
          <List>
            {habits.map((h, index) => (
              <ListItem key={index} divider>
                <ListItemText
                  primary={h.name}
                  secondary={`${dayjs(h.time).format("hh:mm A")}`}
                />
                
                  <Checkbox
                    checked={completed[h.name] || false}
                    onChange={() => handleCheck(h.name)}
                    disabled={completed[h.name] === true} // ✅ ek baar tick ho gaya to dobara change nahi hoga
                  />
                
              </ListItem>
            ))}
          </List>
        )}
      </Card>
    </Container>
  );
};

export default Dashboard;
