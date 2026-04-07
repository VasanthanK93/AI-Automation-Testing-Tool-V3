/*
Simple in-memory vector store
Used for demo RAG context retrieval
*/

const knowledgeBase = [

 {
  id: "login-1",
  text: "Login requires valid email and password"
 },

 {
  id: "login-2",
  text: "After successful login user should be redirected to dashboard"
 },

 {
  id: "security-1",
  text: "Invalid login attempts should display error message"
 },

 {
  id: "profile-1",
  text: "Users should be able to update their profile name and save changes"
 },

 {
  id: "settings-1",
  text: "Users should toggle notifications in settings"
 }

]

function getKnowledge(){

 return knowledgeBase

}

module.exports = getKnowledge