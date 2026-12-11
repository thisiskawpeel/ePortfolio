"use strict";
const btn=document.getElementById("menuBtn"),nav=document.getElementById("nav");
btn.addEventListener("click",()=>{const o=nav.classList.toggle("open");btn.setAttribute("aria-expanded",o);});
const f=document.getElementById("cForm");
if(f){f.addEventListener("submit",e=>{e.preventDefault();
const n=f.n.value.trim(),m=f.e.value.trim(),t=f.m.value.trim(),note=document.getElementById("note");
if(!n||!t||!/^\S+@\S+\.\S+$/.test(m)){note.textContent="Enter your name, a valid email address, and a message.";return;}
note.textContent="Opening your email app. Send the message from there.";
location.href="mailto:kapilpudasaini1@gmail.com?subject="+encodeURIComponent("Portfolio message from "+n)+"&body="+encodeURIComponent("Name: "+n+"\nEmail: "+m+"\n\n"+t);});}
