// const names:string[] = ["ali"] 

// const num:number[]  = [12,34,56,55,22,1,1] 

// const bo:Array<boolean>= [true,false]

type Data  ={
    name : string;
    price:number
}

const data:Data[]=[
    {name:"khan",price:12},
    {name:"ali",price:12},
    {name:"khan",price:12}
]

const datamap : string[] = data.map((item) => {
    console.log("data", item.name);
    return item.name;
});

const chai:[string,number]=["ali",3]

enum type {
    SMALL,
    LARGE,
    MEDUIM
}

const size :type = type.LARGE

enum num {
    one=1,
    two=2,
    three=3
}