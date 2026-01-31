const users = [
  {
    dpPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    storyPhoto: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    dpPhoto: "https://images.unsplash.com/photo-1581403341630-a6e0b9d2d257?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHBvcnRyYWl0fGVufDB8fDB8fHww",
    storyPhoto: "https://images.unsplash.com/photo-1491553895911-0055eca6402d"
  },
  {
    
    dpPhoto: "https://images.unsplash.com/photo-1539614474468-f423a2d2270c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHBvcnRyYWl0fGVufDB8fDB8fHww",
    storyPhoto: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  {
    dpPhoto:"https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    storyPhoto: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
  },
  {
    dpPhoto:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fHBvcnRyYWl0fGVufDB8fDB8fHww",
    storyPhoto: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  }
];

const story = document.querySelector('.stories')
let sum =" "

users.forEach((elem,idx)=>{
    sum=sum+`
    <div class="story">
            <img id="${idx}"src="${elem.dpPhoto}" alt="">
    </div>`
})
story.innerHTML=sum

document.querySelector('.insta').addEventListener('click',(elem)=>{
    console.log(users[elem.target.id].storyPhoto); 
})

story.addEventListener('click',(elem)=>{
    document.querySelector('.display').style.display="block"
    document.querySelector('.display').style.backgroundImage=`url(${users[elem.target.id].storyPhoto})`
    setTimeout(()=>{
        document.querySelector('.display').style.display="none"
    },2000)
})