let quizData=[
    {
        qno:1,
        qname:"Which of the following tag is used to display image in html",
        a:"h1",
        b:"p",
        c:"img",
        d:"br",
        correct:3
    },
    {
        qno:2,
        qname:"Which of the following tag is used to bold the letters in html",
        a:"b",
        b:"i",
        c:"img",
        d:"hr",
        correct:1
    },
     {
        qno:1,
        qname:"Which of the following tag is used to go to next line in html",
        a:"hr",
        b:"br",
        c:"h3",
        d:"p",
        correct:2
    }
]
 let q=0;
 let answered=0;
 let p=q-1
 let ans=0;
 let crt=[];
let que=document.getElementById("question");
let prev=document.getElementById("prev");
let next=document.getElementById("next");
let submit=document.getElementById("Submit");
let answer=document.querySelectorAll('.answer');
console.log(answer);
//input feilds
let one=document.getElementById("one");
let two=document.getElementById("two");
let three=document.getElementById("three");
let four=document.getElementById("four");
//all labels
let label=document.querySelectorAll('.lab')

//individual lables;
let a=document.getElementById("a");
let b=document.getElementById("b");
let c=document.getElementById("c");
let d=document.getElementById("d");
console.log(label);

loadquiz();

function loadquiz(){
    prev.style.visibility='hidden';
 
    que.innerHTML=quizData[0].qname
    a.innerHTML=quizData[0].a;
    b.innerHTML=quizData[0].b;
    c.innerHTML=quizData[0].c;
    d.innerHTML=quizData[0].d;
   console.log(`q=${q} and que no = ${q+1}`);
    
}
let pcheck=false;
function nextbutton(e){
    console.log("prevcheck:"+prevcheck());
    if(prevcheck()){
          for(i=0;i<answer.length;i++){   
            answer[i].checked=false;
          }
          answer[answered-1].checked=true;
    }
    q++;   
    if(check()){
        if(quizData[q-1].correct==answered){ 
            ans+=1;
            console.log("correctly answerd  1:"+ans);  
        }
        else if(quizData[q-1].correct!=answered && !prevcheck() && q==1){
            ans--;
            if(ans<0){ans=0};
            console.log("correctly answerd 2 :"+ans); 
        }  
        else if(quizData[q-1].correct!=answered && !prevcheck()){
            if(ans<0){ans=0};
            console.log("correctly answerd 3 :"+ans); 
        }
        else if(!prevcheck()){
            ans--;
            if(ans<0){ans=0};
            console.log("correctly answerd  4:"+ans); 
        }     
        if(!prevcheck()){
          for(i=0;i<answer.length;i++){   
            answer[i].checked=false;
          }
        }
       prev.style.visibility='visible';
    }
    else{
        alert("please select any option")
        q--;
    }
   

    que.innerHTML=quizData[q].qname
    a.innerHTML=quizData[q].a;
    b.innerHTML=quizData[q].b;
    c.innerHTML=quizData[q].c;
    d.innerHTML=quizData[q].d;
    // q++;
    console.log(`q=${q} and que no = ${q+1}`);
    pcheck=false;
    sbutton();
}

function prevcheck(){
    return pcheck;
}

function sbutton(){
    if(q==quizData.length-1){
        next.style.display='none';
        submit.style.display='block'
    }   
    else{
        next.style.display='block';
        submit.style.display='none'
    }
}
function check(){
    isvalid=false;
    for(i=0;i<answer.length;i++){
        if(answer[i].checked){
            isvalid=true;
            answered=i+1;
            console.log(answered);
            
            crt.push(answered);
        }
    }
    return isvalid
   
}
function prevbutton(e){
    if(check()){
      answer[answered-1].checked=true; 
      pcheck=true 
    }
    q--;
    console.log(" prev button correctly answerd :"+ans);   
  
    console.log(`q=${q} and que no = ${q+1}`);
    if(q==0){
        prev.style.visibility='hidden';
        answer[crt[q]-1].checked=true
        que.innerHTML=quizData[q].qname
        a.innerHTML=quizData[q].a;
        b.innerHTML=quizData[q].b;
        c.innerHTML=quizData[q].c;
        d.innerHTML=quizData[q].d;
    }else{
        answer[crt[q]-1].checked=true
        que.innerHTML=quizData[q].qname
        a.innerHTML=quizData[q].a;
        b.innerHTML=quizData[q].b;
        c.innerHTML=quizData[q].c;
        d.innerHTML=quizData[q].d;
        ans--;
    }  
    sbutton()
}

next.addEventListener("click",nextbutton)

submit.addEventListener('click',function(){
    console.log(`q=${q} and que no = ${q+1}`);
    if(prevcheck()){
          for(i=0;i<answer.length;i++){   
            answer[i].checked=false;
          }
          answer[answered-1].checked=true;
    }
   if(check()){
        if(quizData[q].correct==answered){ 
            ans+=1;
        }
        que.innerHTML=""
        que.innerHTML+=`Correctly Answerd is ${ans}/${quizData.length}`
        document.querySelector('.options').style.display='none';
        // document.getElementById("buttons").style.display='none';
        document.getElementById("Review").style.display='block';
        document.getElementById("prev").style.display='none';
        document.getElementById("next").style.display='none';
        document.getElementById("Submit").style.display='none';
        // document.getElementById
    }
    else{
        alert("please select any option")
        que.innerHTML=quizData[q].qname
        a.innerHTML=quizData[q].a;
        b.innerHTML=quizData[q].b;
        c.innerHTML=quizData[q].c;
        d.innerHTML=quizData[q].d;
    }
    
})
 prev.addEventListener('click',prevbutton)