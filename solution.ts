const formatValue =(value : number |string | boolean) =>{
    if( typeof value ==='string'){
        return value.toUpperCase();
    }else if(typeof value === 'number'){
        return value*10;
    }else{
        if( value === true){
            return 'False';
    }    return 'True';
    }
}


const getLength =(value : string | any[]) =>{
    if(typeof value === 'string'){
        return value.slice().length;
    }else if(Array.isArray(value)){
        return value.length;
    }
}


class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string{
        return `'Name: ${this.name}, Age: ${this.age}'`;
    }
}
const person1  = new Person ('jhon Doe', 30);
const person2  = new Person ('Alice', 25);




interface Item {
    title: string;
    rating: number;
}

const filterByRating = (items:Item[])=>{
    return items.filter(item=>item.rating >= 4 && item.rating <= 5).map(item=>(
        {
            title: item.title,
            rating: item.rating
        }))
}

const books = [
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
];




interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

const filterActiveUsers = (users: User[]) =>{
    return users.filter(user => user.isActive === true).map(user =>{
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            isActive: user.isActive
        }
    })
} 

const users = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
];


interface Book {
        title: string;
        author: string;
        publishedYear: number;
        isAvailable: boolean;
}

const printBookDetails = (book : Book) =>{
        console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Availability: ${book.isAvailable ? 'Yes' : 'No'}`);
}

const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};

printBookDetails(myBook);





const getUniqueValues = (arr1: (string | number)[], arr2: (string | number)[]) => {
    
    const result: (string | number)[] = [];

    const addUnique = (value: string | number) => {

        let exists = false;
        
        for (let i = 0; i < result.length; i++) {
            if (result[i] === value) {
                exists = true;             
            }
        }
        if (!exists) {
            result.push(value);
        }
    };

    for (let i = 0; i < arr1.length; i++) {
        addUnique(arr1[i]);
    }


    for (let i = 0; i < arr2.length; i++) {
        addUnique(arr2[i]);
    }


    return result;
    
};

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];





interface Products{
    name: string;
    price: number;
    quantity: number;
    discount?: number;
} 

const calculateTotalPrice = (products: Products[])=>{

    return products.reduce((total, product)=>{
        const totalProductPrice = product.price * product.quantity;


        let discountedPrice;
        if(product.discount !== undefined){
            discountedPrice = totalProductPrice - (totalProductPrice * product.discount/100); 
        }else{
            discountedPrice = totalProductPrice;
        }

        return total + discountedPrice;
    },0);
}

const products = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];


