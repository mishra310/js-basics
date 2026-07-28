//nst prompt=require("prompt-sync")();//for common js
import PromptSync from "prompt-sync";//ES6 modules
const prompt = PromptSync();
let year= parseInt( +prompt("ENter a year"));
if (
  (year %4==0 && year%100!=0 || year%400==0)
)

  console.log("year is leap");

else{
  console.log("this is not leap lear");
}