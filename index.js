
let elm = document.getElementById("mohamed") ;


elm.innerHTML = `
 <div class="chair">
                    
                         <img src="chair1.jpg" alt="" class="img">
                         <div class="chairprice">
                            <p><span class="span"><b>product Name</b> </span></p>
                            <p><b>29.99€</b></p>
                         </div>
                       <p class="chairdescription">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consectetur, minus.</p>
                    

                </div>
`;

for (let i = 0; i < 3; i++) {
    elm.innerHTML += `
    <div class="chair">
                    
                         <img src="chair1.jpg" alt="" class="img">
                         <div class="chairprice">
                            <p><span class="span"><b>product Name</b> </span></p>
                            <p><b>29.99€</b></p>
                         </div>
                       <p class="chairdescription">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consectetur, minus.</p>
                    

                </div>
    
  `;
   
    
}


