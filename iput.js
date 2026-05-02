const inputel=document.getElementById("input-el")
const buttunel=document.getElementById("button-el")
const saveTab=document.getElementById("save-tab")
const ulel=document.getElementById("ul-el")
const deletel=document.getElementById("delete-el")
let myleads=[]
console.log(saveTab)
const leatFromLocalsorage=JSON.parse(localStorage.getItem("mylead"))

if (leatFromLocalsorage) {
    myleads=leatFromLocalsorage
    reder(myleads)
}


saveTab.addEventListener("click",function () {
   // console.log(tabs[0].url)
   chrome.tabs.query({active:true,currentWindow:true},function(tabs){
    myleads.push(tabs[0].url)
    localStorage.setItem("mylead",JSON.stringify(myleads))
    reder(myleads)
   })
    
})


function reder(leads) {
    let listitem=""
for (let i = 0;  i< leads.length; i++) {
    
//    listitem +="<li><a href='#'>"+array[i]+"</a></li> " 
   listitem+=`
    <li> 
          <a target="_blank" href="${leads[i]}"> ${leads[i]}</a>    
    </li>
       `
    // let li=document.createElement("li") it is same with the code above
    // li.textContent=array[i]
    // ulel.append(li)
} ulel.innerHTML=listitem
}

deletel.addEventListener("click",function () {
    localStorage.clear()
    myleads=[]
    reder(myleads)
})


buttunel.addEventListener("click",function () {
    myleads.push(inputel.value)
    inputel.value=''
    localStorage.setItem("mylead",JSON.stringify(myleads))
    reder(myleads)
    console.log(localStorage.getItem("mylead"))
})
