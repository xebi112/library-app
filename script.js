//declar variables
let textMessage=document.querySelector('.add-book-message');
let librarylist=document.querySelector('.library');

let addBook=document.querySelector('.add-book').addEventListener('click',function(event){
    event.preventDefault();
    let typeBook=document.querySelector('.type-book').value;
    if(!typeBook){
    textMessage.textContent = 'Type a Book'
    }else{
        textMessage.textContent = 'Book Added✅'
    }

   

//created a new li
    let li=document.createElement('li');
    //wheever user types in the input === to the il
    li.textContent = typeBook;
    //added the li to the ul
    librarylist.appendChild(li);
     
})
// search button
 let searchBook=document.querySelector('.search-book').addEventListener('click',function(){
   //input field
let category=document.querySelector('.category').value.toLowerCase();
//text
let readSearch=document.querySelector('.read-search');
  //arry of book categories  
let bookslist=[
    "Programming",
    "Science",
    "Bussiness",
    "Religious Books",
    "Fantacy"
]
let found=false;
//forEach loop
 bookslist.forEach(call)
function call(booksValue){
 if(booksValue.toLowerCase()===category){
        found=true;
    }
    if(found){
        readSearch.textContent ="Category found"
    }else{
        readSearch.textContent ="Category not found"
    }

}

})

