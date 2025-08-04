import React from 'react';
import { useState } from 'react';
import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";
import { useDispatch } from 'react-redux'; // Adjust the import based on your project structure
import type { AppDispatch } from '../store/store';
import { addHabit } from '../store/Habit-slice';


const AddHabitForm:React.FC = () => {

const [name, setName] = useState ('')
const [frequency, setFrequency] =useState<'daily' | 'weekly'>('daily'); 
const dispatch = useDispatch<AppDispatch>(); // Assuming you have a custom hook to use the dispatch function

const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if(name.trim() ) {
      dispatch(
        addHabit({
           name,
            frequency
           })
           // Clear the input field after submission
          ); 
          setName('');
}};
  return (
  <form onSubmit={handleSubmit}>
    <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
    }}>
        <TextField
            label="Habit Name"  
            value={name}
            onChange={(e) => setName(e.target.value)} 
            placeholder='Enter habit name'
            fullWidth 
        />
        <FormControl fullWidth>
          <InputLabel >Frequency</InputLabel>
          <Select value={frequency}
          label="select frequency" 
          onChange={(e)=>setFrequency(e.target.value as 'daily' | 'weekly'  )} 
          >
            <MenuItem value="daily">Daily</MenuItem> 
            <MenuItem value="weeklty">Weekily</MenuItem>
            </Select>
        </FormControl>
            <Button type='submit' variant='contained' color='primary'>Add Habit</Button>
    </Box>
  </form>
);};

export default AddHabitForm