// interface Human {
//     name: string
//     age: number
//     race: string
// }

// abstract class Person implements Human {
//     name: string
//     age: number
//     race: string
//     alive:boolean = true
//     
//     mortality(status: boolean) {
//         // this.alive = !this.alive
//         this.alive = status;
//         console.log("Mortality spell has been casted!");
//     }
//     
//     constructor(name:string, age:number, race:string) {
//         this.name = name
//         this.age = age
//         this.race = race
//     }
// }

// class Nigerian extends Person {
//     
//     constructor(name:string, age:number) {
//         super(name, age, "Black")
//     }
//     
// }

// class American extends Person {
//     
//     constructor(name:string, age:number) {
//         super(name, age, "White")
//         this.mortality(false)
//     }
//     
// }
// let Barb = new American("Barb", 20)
//     
// console.log(Barb);
// console.log(Barb.mortality(false));


class ListNode<T> {
    data: T
    next: ListNode<T> | null = null
    
    constructor(data:T){
        this.data = data
    }
}


class SinglyLinkedList<T>{
    head: ListNode<T> | null = null
}


// Add a new node to the end of the list 

// Add a new node inside the list at a specified position

// Change head

// Remove from linked list

// get the length of the list 

constructor(head:ListNode<T> | null){
    this.head = head;
}













