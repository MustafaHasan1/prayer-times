import React from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function Prayer({ name, time, image, textStyle, isNext }) {
  return (
    <Card
  sx={{
    width: '100%',
    border: isNext ? '3px solid #377942' : '1px solid #ccc',
    borderRadius: 3,
    background: isNext ? '#e6f2e6' : '#fafafa',
    transition: 'all 0.3s ease',
    boxShadow: isNext ? '0 0 15px rgba(55, 121, 66, 0.5)' : '0 2px 5px rgba(0,0,0,0.1)',
  }}
>

      <CardMedia
        component="img"
        image={image}
        alt={name}
        sx={{
          width: '100%',
          height: { xs: 120, sm: 140, md: 160 },
          objectFit: 'cover', 
        }}
      />
      <CardContent>
        <Typography
          gutterBottom
          variant="h6"
          component="div"
          sx={{ ...textStyle, fontSize: { xs: 16, sm: 18, md: 20 } }}
        >
          {name}
        </Typography>
       <Typography
  variant="subtitle1"
  sx={{
    color: isNext ? "#377942" : '#555555',
    fontWeight: 'bold',
    ...textStyle,
  }}
>

          {time}
        </Typography>
      </CardContent>
    </Card>
  );
}
