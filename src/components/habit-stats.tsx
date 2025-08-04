import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch,RootState } from '../store/store';
import { fetchHabits } from '../store/Habit-slice';
import { LinearProgress, Paper, Typography } from '@mui/material';

const HabitStats:React.FC = () => {
    const {habits ,isLoading,error} =   useSelector((state:RootState) => state.habits);
    const dispatch = useDispatch<AppDispatch>();

useEffect(()=>{
    dispatch(fetchHabits());
},[]);

const getCompletedToday = () => {
    const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
    return habits.filter(habit => habit.complettedDates.includes(today)).length;
}

const getStreak = (habit:Habit) => {
    let streak = 0;
    const currentDate = new Date();

    while(true){
        const dateString = currentDate.toISOString().split('T')[0];
        if(habit.complettedDates.includes(dateString)) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1); // Move to the previous day
        }else{
            break; // Stop if a date is found that is not completed
        }
       
}
 return streak; 
};

const getLongestStreak = () => {
    return Math.max(...habits.map(getStreak),0);
}

if(isLoading) {
    return <LinearProgress/>
}
if (error) {
    return <Typography color='error'>Error: {error}</Typography>    
}

  return (
    <Paper elevation={2} sx={{p:2,mt:4}}>
        <Typography variant='h6' gutterBottom>
Habit Statistics
        </Typography>
        <Typography variant='body1'>
Total Habits:{habits.length}
        </Typography>
         <Typography variant='body1'>
Completed today:{getCompletedToday()}
        </Typography>
         <Typography variant='body1'>
Longest Streak:{getLongestStreak()}
        </Typography>
    </Paper>
  )
}

export default HabitStats