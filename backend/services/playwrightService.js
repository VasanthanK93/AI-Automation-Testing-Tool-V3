// const { chromium } = require("playwright")

// async function run(testCase){

//  const browser = await chromium.launch({ headless:true })

//  const page = await browser.newPage()

//  let status = "Passed"

//  try{

//   await page.goto("http://localhost:5174/login")

//   for(const step of testCase.steps){

//     if(step.includes("Enter valid email") || step.includes("Enter email: test@demo.com") || step.includes("Login with valid credentials") || step.includes("Login and navigate to Profile page") || step.includes("Login and navigate to Dashboard") || step.includes("Login and navigate to Settings") || step.includes("Login and navigate to Settings page") || step.includes("Login and navigate to Profile page") || step.includes("Login and navigate to Admin page")){
//        await page.fill("#email","test@demo.com")
//     }

//     if(step.includes("Enter valid password") || step.includes("Enter password: password123") || step.includes("Login with valid credentials") || step.includes("Login and navigate to Profile page") || step.includes("Login and navigate to Dashboard") || step.includes("Login and navigate to Settings") || step.includes("Login and navigate to Settings page") || step.includes("Login and navigate to Profile page") || step.includes("Login and navigate to Admin page")){
//        await page.fill("#password","password123")
//     }

//     if(step.includes("Click login")){
//        await page.click("#login")
//     }

//   }

//   const url = page.url()

//   if(!url.includes("dashboard")){
//       status = "Failed"
//   }

//  }
//  catch(err){

//   console.error("Test execution error:",err)

//   status="Failed"

//  }

//  await page.screenshot({
//    path:`screenshots/${testCase.test_name}.png`
//  })

//  await browser.close()

//  return status

// }

// module.exports = { run }

const { chromium } = require("playwright")

async function run(testCase){

 const browser = await chromium.launch({ headless:false })
 const page = await browser.newPage()

 let status = "Passed"

 try{

  console.log("Running Test:", testCase.test_name)

  await page.goto("http://localhost:5174/login")

  for(const step of testCase.steps){

   const s = step.toLowerCase()

   if(s.includes("Open the login page")){
     await page.goto("http://localhost:5174/login")
   }

   if(s.includes("Enter email: test@demo.com and password: invalidpassword")){
     await page.fill("#email","test@demo.com")
     await page.fill("#password","wrongpassword")
   }

   if(s.includes("Enter email: test@demo.com and password: password123")){
     await page.fill("#email","test@demo.com")
     await page.fill("#password","password123")
   }

   if(step.includes("Enter valid email") || step.includes("Enter email: test@demo.com") || step.includes("Login with valid credentials") || step.includes("Login and navigate to Profile page") || step.includes("Login and navigate to Dashboard") || step.includes("Login and navigate to Settings") || step.includes("Login and navigate to Settings page") || step.includes("Login and navigate to Profile page") || step.includes("Login and navigate to Admin page")){
       await page.fill("#email","test@demo.com")
    }

   if(step.includes("Enter valid password") || step.includes("Enter password: password123") || step.includes("Login with valid credentials") || step.includes("Login and navigate to Profile page") || step.includes("Login and navigate to Dashboard") || step.includes("Login and navigate to Settings") || step.includes("Login and navigate to Settings page") || step.includes("Login and navigate to Profile page") || step.includes("Login and navigate to Admin page")){
       await page.fill("#password","password123")
       await page.click("#login")
    }

   if(s.includes("enter invalid")){
     await page.fill("#password","wrongpassword")
     await page.click("#login")
   }

   if(s.includes("click login") || s.includes("Click the Login button")){
     await page.click("#login")
   }

   if(s.includes("navigate to profile")){
     await page.goto("http://localhost:5174/profile")
   }

   if(s.includes("navigate to settings")){
     await page.goto("http://localhost:5174/settings")
   }

   if(s.includes("navigate to admin")){
     await page.goto("http://localhost:5174/admin")
   }

  }

  const url = page.url()

  if(!url.includes("dashboard") &&
     testCase.test_name.toLowerCase().includes("valid")){
     status = "Failed"
  }

 }
 catch(err){

  console.log("Execution Error:", err)

  status = "Failed"

 }

 await page.screenshot({
   path:`screenshots/${testCase.test_name}.png`
 })

 await browser.close()

 return status

}

module.exports = { run }