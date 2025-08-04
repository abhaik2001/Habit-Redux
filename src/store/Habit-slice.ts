import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";  

export interface Habit {
    id: string;
    name: string;
    frequency: "daily" | "weekly" ;
    complettedDates: string[];
    createdAt: string;
}

interface HabitState {
    habits: Habit[]; 
    isLoading?: boolean;
    error:string | null;
 }

const initialState: HabitState ={
    habits: [],
    isLoading: false,   
  error: null
}; 

export const fetchHabits = createAsyncThunk("habits/fetchHabits", async ()=>{
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate a network request
    const mockHabits: Habit[] = [
        {
            id: "1",
            name: "Exercise",
            frequency: "daily",
            complettedDates: ["2023-10-01", "2023-10-02"],
            createdAt: "2023-09-30T12:00:00Z"
        },
        {
            id: "2",
            name: "Read a book",
            frequency: "weekly",
            complettedDates: ["2023-10-01"],
            createdAt: "2023-09-29T12:00:00Z"
        }
    ];
    return mockHabits;
})

const habitSlice = createSlice({
    name: 'habits',
    initialState,
    reducers: {
        addHabit:(state, action:PayloadAction<{name:string,frequency: "daily" | "weekly"}>) => {
            const newHabit: Habit = {
                id: Date.now().toString(),
                name: action.payload.name,
                frequency: action.payload.frequency,
                complettedDates: [],
                createdAt: new Date().toISOString(),
            };
            state.habits.push(newHabit);
        },
        toggleHabit :( state,
            action: PayloadAction<{id:string, date:string}>)=>{
         const habit = state.habits.find(h => h.id === action.payload.id); 
         
         if(habit) {
           const index = habit.complettedDates.indexOf(action.payload.date);
           if(index > -1){
                habit.complettedDates.splice(index, 1);
           }else{
            habit.complettedDates.push(action.payload.date);
           }
         }  
    },
},
extraReducers:(builder)=>{
    builder.addCase(fetchHabits.pending, (state) => {
        state.isLoading = true;
    })
    .addCase(fetchHabits.fulfilled,(state,action)=>{
        state.isLoading = false;
       state.habits=action.payload;
    })
    .addCase(fetchHabits.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to fetch habits";         
});
},
});
 
export const {addHabit, toggleHabit} = habitSlice.actions;
export default habitSlice.reducer;