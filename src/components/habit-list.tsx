import { Box, Button, Grid, LinearProgress, Paper, Typography } from '@mui/material';
import{type AppDispatch, type RootState } from '../store/store'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import { toggleHabit, type Habit } from '../store/Habit-slice';

const HabhitList:React.FC= () => {

 const {habits} =   useSelector((state:RootState) => state.habits);
const dispatch = useDispatch<AppDispatch>();

 const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format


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
  return (
   <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 ,mt:4}}>
    {habits.map((habit) => {
        return <Paper key={habit.id} elevation={2} sx={{ padding: 2 }}>
            <Grid container alignItems={'center'} justifyContent='space-between'>
                <Grid>
                    <Typography variant='h6' >{habit.name}</Typography>
                                        <Typography variant='body2' color='text.secondary' sx={{textTransform:"capitalize"}} >{habit.frequency}</Typography>

                </Grid>
                <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', justifyContent:"flex-end", 
                        gap: 1 }}>
                        </Box>
                        <Button variant='outlined'
                        color={
                            habit.complettedDates.includes(today) ? 'success' : 'primary'
                        }
                        startIcon={<CheckCircleIcon />}
                        onClick={()=>{
                            dispatch(toggleHabit({id: habit.id, date: today }));
                        }}
                        >{habit.complettedDates.includes(today) ? "completed" : "Mark completed"} </Button>
                        <Button variant='outlined' color='error' startIcon={<DeleteIcon/>}>Remove</Button>
                    </Grid>   
                         </Grid>
                         <Box sx={{ mt: 2, textAlign: 'center' }}>
                            <Typography variant='body2' color='text.secondary'>
                               current Streak: {getStreak(habit)} days
                            </Typography>
                            <LinearProgress 
                            variant='determinate'
                             value={(getStreak(habit) / 30) * 100}
                             sx={{mt:1}}>
                                
                            </LinearProgress>
                         </Box>

        </Paper>
    })}
      
   </Box>
  )
}

export default HabhitList