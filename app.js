
async function register(){
  await fetch("/register", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({name:"User"})
  });
  alert("registered");
}

async function order(){
  await fetch("/order", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({buyer:"1", seller:"2", amount:1000})
  });
  alert("order created");
}

async function confirm(){
  await fetch("/confirm", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({orderId:"1"})
  });
  alert("confirmed");
}
