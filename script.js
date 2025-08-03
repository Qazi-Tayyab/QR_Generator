function generateQr(){
    if(imgText.value != ""){

   imgQr.src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="
     + imgText.value; 
     imgBox.classList.add("show-img");
    }else{
        imgText.classList.add("error");
        setInterval(()=>{
            imgText.classList.remove("error");
        },1000);
    }
    
}
let imgBox=document.querySelector(".img_box");
let imgText=document.querySelector("#img_text");
let imgQr=document.querySelector("#img_qr");