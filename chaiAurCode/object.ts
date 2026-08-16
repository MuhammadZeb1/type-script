// let tea : {
//     names:string
//     price : number;
//     isHot : boolean
// }

// tea = {
//     names :"ali",
//     price: 34,
//     isHot:true


// }


type Tea ={
    name :string;
    price:number;
    ishot:boolean
}

// const tea:Tea = {
//     name:"adrak chai",
//     price:23,
//     ishot:false
// }
// let names:string

function chai(updates: Partial<Tea>) {
    console.log("updates",updates)
}

chai({name:"khan"})

