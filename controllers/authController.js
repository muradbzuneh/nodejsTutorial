const userDB ={
  users: require('../model/users.json'),
  setUsers:function(data) {this.users = data}
}
const bcrypt = require('bcrypt');

const handleLogin = async (req, res) =>{
  const {user, pwd} = req.body;
  if(!user || !pwd) return res.status(400).json({'messege':'Username and password are required'});

  const founduser = userDB.users.find(person => person.username = user);
if(!founduser) return res.send.status(401);//Unauthrazation

const match = await bcrypt.compare(pwd, founduser.Password);

if(match){
  res.json({'sucess': `user ${user} is logged in` })
}
else{
  res.send.status(401);
}
}
module.exports = {handleLogin};