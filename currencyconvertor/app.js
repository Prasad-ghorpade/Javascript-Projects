
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select")
const tocurr = document.querySelector(".to select")
const msg= document.querySelector(".msg")

for (let select of dropdowns){
  for (let CurrencyCode in countryList){
    let newoption=document.createElement("option");
    newoption.innerText= CurrencyCode;
    newoption.value= CurrencyCode;
    if (select.name==="from" && CurrencyCode==="USD"){
      newoption.selected="selected"
    }else if (select.name==="to" && CurrencyCode==="INR"){
      newoption.selected="selected"
    }
    select.append(newoption)
  }

  select.addEventListener("change", (evt)=>{
    updateflag(evt.target)
  })
}


const updateflag=(element)=>{
  let CurrencyCode = element.value;
  let countrycode = countryList[CurrencyCode];
  let newsrc= `https://flagsapi.com/${countrycode}/flat/64.png`;
  let img= element.parentElement.querySelector("img");
  img.src=newsrc;
}

btn.addEventListener("click",(evt)=>{
  evt.preventDefault();
  let amount= document.querySelector(".amount input");
  let amtval= amount.value;

  if(amtval==="" || amtval < 1){
    amtval=1;
    amount.value="1";
  }
  getExchangerate(amtval);
})


const getExchangerate= async (amtval)=>{
const base_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies";
const finalurl= `${base_URL}/${fromcurr.value.toLowerCase()}.json`;
const response= await fetch(finalurl);
const data= await response.json();
const allrates= data;
const exchangerate= allrates[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
console.log(exchangerate)
const finalamout= amtval * exchangerate;
updatemsg(amtval, finalamout);
}

const updatemsg=(amtval,finalamout)=>{
  msg.innerText=`${amtval} ${fromcurr.value} = ${finalamout.toFixed(2)} ${tocurr.value}`
}
