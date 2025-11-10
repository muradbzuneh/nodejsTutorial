const userDB ={
  users: require('../model/users.json'),
  setUsers:function(data) {this.users = data}
}

const fsPromise = require('fs/promises');
const path = require('path');
const bcrypt = require('bcrypt');

const handleNewUser = async(req, res)=>{
  const {user, pwd} = req.body;
  if(!user || !pwd) return res.status(400).json({'messege':'Username and password are required'});

  const duplicate = userDB.users.find(person => person.username === user);

  if(duplicate) return res.sendStatus(409); //Conflict

  try{
    const hashpwd = await bcrypt.hash(pwd, 10);
    const newuser = {"username": user, "Password": hashpwd}
    userDB.setUsers([...userDB.users, newuser]);

    await fsPromise.writeFile(
      path.join(__dirname, '..', 'model', 'users.json'),
      JSON.stringify(userDB.users)
    );
    console.log(userDB.users);
    res.status(201).json({'messege':`New user ${user} created!`}
    )

  } catch (err){
    
res.status(500).json({'messege': err.message});
  }
}

module.exports = {handleNewUser};