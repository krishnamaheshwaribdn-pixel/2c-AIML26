const EventEmitter = require('events');
const s = new EventEmitter();
s.on('greet', (name) => {
    console.log(`This is ${name} from Ai&Ml (c)`);
});
s.emit('greet', 'krishna');
s.on('exit', (site) => {
    console.log(`Thanks for visiting ${site}`);
});
s.emit('exit', 'Amazon');

class Button extends EventEmitter {
    click() {
        console.log('Button clicked!!');
        this.emit('click', 'User clicked the button');
    } 
}
const b = new Button();
b.on('click', (event) => {
    console.log(`Button Event: ${event}`);
});
b.click();

console.log('\n--- Event Loop Demonstration ---');
console.log('1. Synchronous code');
process.nextTick(() => {
    console.log('2. process.nextTick()');
});
setTimeout(() => {
    console.log('3. setTimeout()');
}, 0);
setImmediate(() => {
    console.log('4. setImmediate()');
});
console.log('5. Synchronous code completed');
