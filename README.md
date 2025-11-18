১. What are some differences between interfaces and types in TypeScript?

Interfaces: Interfaces হলো একটি object বা class কাঠামো নির্ধারণ করার উপায়। Interfaces সাধারনত ব্যবহার করা হয়  object Stucture, class structure, contract।
 
Interfaces শুরু হয়  interface name{} দিয়ে। = ব্যবহার করা হয় না। Interfaces কে Extend এবং পুনরায় declare করা যায়।

        interface person {
            name: string;
            age: number;
        }

Type : Type কে Type Alias ও বলা হয়ে থাকে। এটি দিয়ে যেকোনো ধরনের টাইপ define করা যায়। 
এটি object, funtion, union, primitive, tuple সব কিছু define করা যায়।

        type user={
            name: string;
            age: number;
        }
Type এ = ব্যবহার করা হয়।



    -------------------------------------*******----------------------------------------

২. What is the use of the keyof keyword in TypeScript? Provide an example.

keyof object type এর key গুলোর union type বানায়। object এর সব property নামকে একটি type হিসেবে পেয়ে থাকে।

            > object এর key গুলোকে type হিসেবে ব্যবহার করতে 
            > Generic Function ব্যবহার করতে
            > Type-safe access করতে
            >Dynamic Key Handling করতে

    Example: type User ={
        name: string;
        age: number;
        isAdmin: boolean;
    }
    type UseKeys = keyof User;



     -------------------------------------*******----------------------------------------

