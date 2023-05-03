const express = require('express');
const app = express();
const cors = require('cors')
const port = process.env.PORT || 5000;

const courses = require('./data/courses.json');
const allCourse = require('./data/allcourse.json');

app.use(cors());

app.get('/', (req, res) => {
    res.send('Course Vision Server is Running')
})

app.get('/courses', (req, res) => {
    res.send(courses);
})

app.get('/course/:id', (req, res) => {
    const id = req.params.id;
    const newCourse = allCourse.filter( c => c.course_id === id);
    res.send(newCourse);
})

app.get('/course-detail/:id', (req, res) =>{
    const id = req.params.id;
    const newCourse = allCourse.find(c => c.id === id);
    res.send(newCourse);
})

app.listen(port, () => {
    console.log('Course Vision Runnig Port', port)
})