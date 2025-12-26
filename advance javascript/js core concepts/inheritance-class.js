// ইনহেরিটেন্স কী জিনিস? এইটা কেন দরকার?

// ইনহেরিটেন্স (Inheritance) হলো object-oriented programming (OOP)-এর একটি কনসেপ্ট, যার মাধ্যমে এক ক্লাস (class) অন্য একটি ক্লাসের প্রপার্টি ও মেথডগুলো উত্তরাধিকারসূত্রে পায়।

// প্যারেন্ট আর চাইল্ড ক্লাসের মধ্যে সম্পর্ক extends কিওয়ার্ড দিয়ে তৈরি হয় ???

// এই সম্পর্ককে বলে "Inheritance relationship", যেখানে:

// Parent/Base/Super class → যেটা সাধারণ বৈশিষ্ট্য বা মেথড রাখে

// Child/Derived/Sub class → যেটা extends ব্যবহার করে Parent class-এর বৈশিষ্ট্য গ্রহণ করে


// বেশ কয়েক রকমের যানবাহনের কথা চিন্তা কর। Bus, Truck আর bike। প্রথমে এদের জন্য তোর ইচ্ছামতো (চিন্তা করে করে ) মিনিমাম 5টা করে প্রোপার্টি যোগ কর। তারপর দেখ, কোন কোন প্রোপার্টি কমন, আর কোন কোন প্রোপার্টি আনকমন। তারপর কমন প্রোপার্টিগুলা নিয়ে একটা প্যারেন্ট ক্লাস বানিয়ে ফেল। এরপর প্যারেন্ট ক্লাসকে extends করে চাইল্ড ক্লাসের সাথে রিলেশন বিল্ড কর। তারপর সবগুলা চাইল্ড ক্লাস থেকে অবজেক্ট বানিয়ে চেক করে দেখ, কমন এবং আনকমন সব ধরনের প্রোপার্টি পাচ্ছস কি না। 

class common{
    constructor(name, model, price){
        this.name = name;
        this.model = model;
        this.price = price;

    }
};

class bus extends common{
    constructor(name, model, price, seats, conditionNew){
        super(name, model, price);
        this.seats = seats;
        this.conditionNew = conditionNew;
    }
};
class truck extends common{
    constructor(name, model, price, seats, headLight){
        super(name, model, price);
        this.seats = seats;
        this.headLight = headLight;
    }
};
class bike extends common{
    constructor(name, model, price, seats, hasTowSeat){
        super(name, model, price);
        this.seats = seats;
        this.hasTowSeat = hasTowSeat;
    }
};

const bus1 = new bus("toyota","tyz",  5959, 40, true );
const bike1 = new bike("Honda","xxx", 4000, 2, true );
const truck1 = new truck("mazda","yyy", 7000, 2, true );
console.log(truck1.model)