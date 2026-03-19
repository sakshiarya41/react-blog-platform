import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";

export default function Searchbar({handleChange}){
    const data = ['pariatur' ,'commodi' ,'voluptatem' , 'vitae' , 'reprehenderit' ];

    return(
        <Autocomplete onInputChange={(event , value) => (handleChange(value))}
            options={data}
            renderInput={(params) => <TextField {...params} label="Search" />}
        />
    );
}


