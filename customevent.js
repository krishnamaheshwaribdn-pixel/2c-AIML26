
const EventEmitter = require('events');

const event = new EventEmitter();

let present = 0;
let absent = 0;
event.on('present', () => {
    present++;
    console.log(`Present: ${present}`);
});
event.on('absent', () => {
    absent++;
    console.log(`Absent: ${absent}`);
});

const EventEmitter = require('events');

const exam = new EventEmitter();

exam.on('examStarted', () => {
    console.log("Examination has started.");
});

exam.on('answerSubmitted', (roll, answer) => {
    console.log("Roll Number:", roll);
    console.log("Submitted Answer:", answer);
});

exam.on('timeWarning', () => {
    console.log("Warning! Only 5 minutes remaining.");
});

exam.on('examCompleted', () => {
    console.log("Examination completed.");
});

exam.on('examSubmitted', () => {
    console.log("Student has submitted the examination.");
});

exam.emit('examStarted');
exam.emit('answerSubmitted', 101, 'JavaScript');
exam.emit('timeWarning');
exam.emit('examCompleted');
exam.emit('examSubmitted');
