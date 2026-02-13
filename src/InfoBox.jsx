import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';



export default function InfoBox({ info }){
    const Init_URL="https://images.unsplash.com/photo-1621260938401-7bdad0aec8fd?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const HOT_URL="https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL="https://images.unsplash.com/photo-1668531387310-9c3c2f272d52?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL="https://images.unsplash.com/photo-1552486289-7a93ac6d69a5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";


    return(
        <div className="InfoBox">
         
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                sx={{ height: 140 }}
                image={
                    info.humidity>80
                    ? RAIN_URL
                    :info.temp>14
                    ?HOT_URL
                    :COLD_URL
                }
                title="green iguana"/>
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city}{
                            info.humidity>80
                            ? <ThunderstormIcon/>
                            :info.temp>14
                            ?<SunnyIcon/>
                            :<AcUnitIcon/>
                        }
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Temperature = {info.temp}°C <br />
                        Humidity = {info.humidity} <br />
                        Min Temp = {info.tempMin}°C <br />
                        Max Temp = {info.tempMax}°C <br />
                        The weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}°C
                    </Typography>


                </CardContent>
            </Card>
        </div>
        </div>
    );
}