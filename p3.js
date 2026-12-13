console.log("Hello, This is krishna from Ai&Ml (c)")
const file = require('fs');

file.writeFile('data.txt', 'Hello krishna!', (err) => {
    if (err) throw err;
    console.log('File created successfully');

    file.readFile('data.txt', 'utf8', (err, data) => {
        if (err) throw err;
        console.log(data);

        file.appendFile('data.txt', '\nWelcome to Node.js!', (err) => {
            if (err) throw err;
            console.log('File updated');

            file.readFile('data.txt', 'utf8', (err, data) => {
                if (err) throw err;
                console.log(data);
	

                file.unlink('data.txt', (err) => {
                    if (err) throw err;
                    console.log('File deleted');
                });
            });
        });
    });
});
