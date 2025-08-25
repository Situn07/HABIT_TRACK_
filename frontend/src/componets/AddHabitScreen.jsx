import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Container,
  Typography,
  Card,
  IconButton,
  Stack,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const HabitScreen = () => {
  const [habit, setHabit] = useState({
    name: "",
    date: dayjs(),
    time: dayjs(),
    reminder: false,
  });

  const [habits, setHabits] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Load habits from localStorage on mount
  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem("habits")) || [];
    setHabits(savedHabits);
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setHabit({ ...habit, [name]: value });
  };

  // Handle reminder switch
  const handleReminderChange = (e) => {
    setHabit({ ...habit, reminder: e.target.checked });
  };

  // Add or update habit
  const handleSubmit = (e) => {
    e.preventDefault();

    const habitToSave = {
      ...habit,
      date: habit.date.format(), // convert dayjs -> string
      time: habit.time.format(),
    };

    let updatedHabits;
    if (editIndex !== null) {
      updatedHabits = [...habits];
      updatedHabits[editIndex] = habitToSave;
      setEditIndex(null);
    } else {
      updatedHabits = [...habits, habitToSave];
    }

    setHabits(updatedHabits);
    localStorage.setItem("habits", JSON.stringify(updatedHabits));

    setHabit({
      name: "",
      date: dayjs(),
      time: dayjs(),
      reminder: false,
    });
  };

  // Delete habit
  const handleDelete = (index) => {
    const updated = habits.filter((_, i) => i !== index);
    setHabits(updated);
    localStorage.setItem("habits", JSON.stringify(updated));
  };

  // Edit habit
  const handleEdit = (index) => {
    const h = habits[index];
    setHabit({
      ...h,
      date: dayjs(h.date),
      time: dayjs(h.time),
    });
    setEditIndex(index);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Card sx={{ p: 3, borderRadius: 3, boxShadow: 4 }}>
          <Typography variant="h4" gutterBottom align="center">
            Habit Tracker
          </Typography>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <TextField
              label="Habit Name"
              name="name"
              value={habit.name}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <DatePicker
              label="Select Date"
              value={habit.date}
              onChange={(newDate) => setHabit({ ...habit, date: newDate })}
              slotProps={{ textField: { fullWidth: true, margin: "normal" } }}
            />

            <TimePicker
              label="Select Time"
              value={habit.time}
              onChange={(newTime) => setHabit({ ...habit, time: newTime })}
              ampm={true}
              slotProps={{ textField: { fullWidth: true, margin: "normal" } }}
            />

            <FormControlLabel
              control={
                <Switch
                  checked={habit.reminder}
                  onChange={handleReminderChange}
                  name="reminder"
                  color="primary"
                />
              }
              label="Reminder"
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 2, borderRadius: 2, py: 1.2 }}
            >
              {editIndex !== null ? "Update Habit" : "Add Habit"}
            </Button>
          </form>
        </Card>

        {/* Habit List */}
        <Box mt={4}>
          <Typography variant="h5" gutterBottom>
            Your Habits
          </Typography>

          {habits.length === 0 ? (
            <Typography>No habits added yet.</Typography>
          ) : (
            <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3 }}>
              <Table>
                <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                  <TableRow>
                    <TableCell><b>#</b></TableCell>
                    <TableCell><b>Habit Name</b></TableCell>
                    <TableCell><b>Date</b></TableCell>
                    <TableCell><b>Time</b></TableCell>
                    <TableCell><b>Reminder</b></TableCell>
                    <TableCell><b>Actions</b></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {habits.map((h, index) => (
                    <TableRow key={index}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{h.name}</TableCell>
                      <TableCell>{h.date ? dayjs(h.date).format("DD/MM/YYYY") : ""}</TableCell>
                      <TableCell>{h.time ? dayjs(h.time).format("hh:mm A") : ""}</TableCell>
                      <TableCell>{h.reminder ? "On ✅" : "Off ❌"}</TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <IconButton color="primary" onClick={() => handleEdit(index)}>
                            <Edit />
                          </IconButton>
                          <IconButton color="error" onClick={() => handleDelete(index)}>
                            <Delete />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </Container>
    </LocalizationProvider>
  );
};

export default HabitScreen;
