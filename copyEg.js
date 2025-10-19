const user={name :"geetha",age:24,address:{city:"ADK"}}

// const copyUser=Object.assign({},user)
// copyUser.name="Madhuri"
// copyUser.address.city="Hyd"

// console.log(user,"original user")
// console.log(copyUser,"copy user")

// const user1={...user}
// user1.name="Gorantla"
// user1.address.city="Bangalore"
// console.log(user,"original user after spread")
// console.log(user1,"user1 after spread")

// const user2=JSON.parse(JSON.stringify(user))
// user2.name="Anusha"
// user2.address.city="Chennai"
// console.log(user,"original user after JSON")
// console.log(user2,"user2 after JSON")

const user3=structuredClone(user)
user3.name="Divya"
user3.address.city="Mumbai"
console.log(user,"original user after structuredClone")
console.log(user3,"user3 after structuredClone")
