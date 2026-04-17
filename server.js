const express = require('express');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'data','db.json');
const app = express();
app.use(express.json());

const bcrypt = require('bcrypt');

//register
const hashed = await bcrypt.hash(password, 10);

//match on login
const match = await bcrypt.compare(password, user.password);

//server static
app.use(express.static(__dirname));




//login an account
app.post('/api/login',(req,res) => {
	const {username,password} =req.body;

	const data = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

	const user = data.users.find(
		u=>u.username === username && u.password === password
	);

	if(user) {
		res.json({
			message: 'Login success',
			user: {id:user.id,username:user.username}
		});
	}else {
		res.status(401).json({message:'Invalid credentails'});
	}
});



//read data
app.get('/api/users',(req,res) => {
	const data = JSON.parse(fs.readFileSync('./data/db.json'));
	res.json(data.users);
});

//add data
app.post('/api/users',(req,res) => {
	const data = JSON.parse(fs.readFileSync('./data/db/json'));
	const newUser = req.body;

	data.users.push(newUser);
	fs.writeFileSync('./data/db/json', JSON.stringify(data,null,2));

	req.json({message: 'User added' });
});

app.listen(3000, () => {
	console.log('Server running on port 3000');

});

