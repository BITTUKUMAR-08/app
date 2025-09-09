/* create variables  to store name,age,address of student

cont studentName = "bittu






create a p[erson object  _> name ,age ,city ={raj,18,pune}
for this ogject  1. add hobby _singing 



const personObj ={
    name: "bittu",
    age:25,
    City:"pune",

} ;
personObj.city="mumbai";
personObj.hobby="dancing";
console.log("age of ", personObj.name);

console.log(personObj);*/





let classroomObjArr =[
    {
    name:"bittu",
    age:24,
    gender:"male",
    grade:10,
    address :{
        fulladdress:"pune",
        pincode:411050,
    
        city:"pune",
    
        houseNo:102,

    } 
},{
        name:"aditya",
    age:25,
    gender:"male",
    grade:10,
    address :{
        fulladdress:"muzaffaurpur",
        pincode:841207,
        city:"patna",
        houseNo:301,

    }
    
},{name:"rohit",
    age:28,
    gender:"male",
    grade:10,
    address :{
        fulladdress:"sitamarhi",
    
        pincode:811021,
        city:"patna",
        houseNo:402,

   }
 
}
];
    

    for (let i in classroomObjArr){
        if (classroomObjArr && classroomObjArr.address && classroomObjArr.address.city ===pune){
       // if (classroomObjArr[i].address.city==="pune"){
            console.log(classroomObjArr[i].name," ",classroomObjArr[i].age," ",classroomObjArr[i].address.pincode);
        }
    }










    const portfolioObj = {
        name:"piyush",
        skill :["c++","javascript","mern"],
        showSkill : function showSkill(){
            console.log(this.skill);
    }
     portfolioObj.showSkill();
}