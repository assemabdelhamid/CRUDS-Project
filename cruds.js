let title = document.getElementById('title')
let price = document.getElementById('price')
let taxes = document.getElementById('taxes')
let ads = document.getElementById('ads')
let discount = document.getElementById('discount')
let btn = document.getElementById('btn')
let count = document.getElementById('count')
let category = document.getElementById('category')
let submit = document.getElementById('submit')
let tbody = document.getElementById('tbody')
let search = document.getElementById('search')

let mood = 'create'
let tmp ;

// console.log(title , price , taxes , ads , discount , btn , count , category)


// get total

function setTotal(){
    if( price.value != ''){
            btn.innerHTML = (+price.value + +taxes.value + +ads.value ) - +discount.value
            btn.style.backgroundColor = 'rgb(9, 87, 255)'
    }
    else{
        btn.innerHTML = ''
        btn.style.backgroundColor = 'red'
    }
}

// create product 

let saveprod ;
if(localStorage.dataprod != null){
    saveprod = JSON.parse(localStorage.getItem('dataprod'))
}
else{
    saveprod = []
}


submit.onclick = function(){
    let infoprod = {
        title: title.value.toLowerCase() ,
        price: price.value ,
        taxes: taxes.value , 
        ads: ads.value , 
        discount: discount.value , 
        total: btn.innerHTML , 
        count: count.value , 
        category: category.value.toLowerCase() , 
    }


 if(title.value != '' && price.value != '' && category.value != '' && count.value <= 100){
      if(mood === 'create'){
     if(infoprod.count > 1){
        for(let i = 0 ; i < infoprod.count ; i++){
                saveprod.push(infoprod)
        }
    }else{
            saveprod.push(infoprod)
    }
   }else{
    saveprod[tmp] = infoprod
    mood = 'create'
    count.style.display = 'block'
    submit.innerHTML = 'Create'
   }
   clearinfo()
}



    localStorage.setItem('dataprod' , JSON.stringify(saveprod))
    
    
    readinfo()
}

function clearinfo(){
    title.value = ''
    price.value = ''
    taxes.value = ''
    ads.value =''
    discount.value='' 
    btn.innerHTML = ''
    count.value =''
    category.value =''
}

function readinfo(){
    setTotal()
    let table = '' ;
    for(let i = 0 ; i < saveprod.length ; i++){
        table += `
        <tr>
            <td>${i+1}</td>
            <td>${saveprod[i].title}</td>
            <td>${saveprod[i].price}</td>
            <td>${saveprod[i].taxes}</td>
            <td>${saveprod[i].ads}</td>
            <td>${saveprod[i].discount}</td>
            <td>${saveprod[i].total}</td>
            <td>${saveprod[i].category}</td>
            <td><button onclick="update(${i})" id="update">update</button></td>
            <td><button onclick="deleteprod(${i})" id="delete">delete</button></td>
                        
         </tr>
    `
    }
    tbody.innerHTML = table

    let deleteall = document.getElementById('deleteall')
    if(saveprod.length > 0){
        deleteall.innerHTML = `<button onclick ="deleteallprod()" >Delete All (${saveprod.length})</button>`
    }
    else{
        deleteall.innerHTML = ''
    }
}
readinfo()

function deleteprod(i){
   saveprod.splice( i , 1 )
    localStorage.dataprod = JSON.stringify(saveprod)
    readinfo()
}

function deleteallprod(){
    saveprod.splice(0)
    localStorage.clear()
    readinfo()
}

//***************************************** */

function update(i){
    scroll({
        top:0,
        behavior:'smooth'
    });
    title.value = saveprod[i].title
    price.value = saveprod[i].price
    taxes.value = saveprod[i].taxes
    ads.value = saveprod[i].ads
    discount.value= saveprod[i].discount
    category.value = saveprod[i].category
    setTotal()
    count.style.display = 'none'
    submit.innerHTML = 'Update'
    mood = 'update'
    tmp = i

}

//**********************************************/


let searchMood = 'title'

function byclick(id){
    if(id == 'searchtitle'){
        searchMood = 'title'  
        search.placeholder = 'Search By Title'
    }else{
        searchMood = 'category'
        search.placeholder = 'Search By Category'
    }
    search.focus()
    search.value = ''
    readinfo()
}

function searchbykeyup(value){
    let table = '';
   if(searchMood == 'title'){
        for(let i = 0 ; i < saveprod.length ; i++){
            if(saveprod[i].title.toLowerCase().includes(value.toLowerCase())){
                
                table += `
        <tr>
            <td>${i}</td>
            <td>${saveprod[i].title}</td>
            <td>${saveprod[i].price}</td>
            <td>${saveprod[i].taxes}</td>
            <td>${saveprod[i].ads}</td>
            <td>${saveprod[i].discount}</td>
            <td>${saveprod[i].total}</td>
            <td>${saveprod[i].category}</td>
            <td><button onclick="update(${i})" id="update">update</button></td>
            <td><button onclick="deleteprod(${i})" id="delete">delete</button></td>
                        
         </tr>
    `

            }



        }
}else{
    for(let i = 0 ; i < saveprod.length ; i++){
            if(saveprod[i].category.toLowerCase().includes(value.toLowerCase())){
            
                table += `
        <tr>
            <td>${i}</td>
            <td>${saveprod[i].title}</td>
            <td>${saveprod[i].price}</td>
            <td>${saveprod[i].taxes}</td>
            <td>${saveprod[i].ads}</td>
            <td>${saveprod[i].discount}</td>
            <td>${saveprod[i].total}</td>
            <td>${saveprod[i].category}</td>
            <td><button onclick="update(${i})" id="update">update</button></td>
            <td><button onclick="deleteprod(${i})" id="delete">delete</button></td>
                        
         </tr>
    `

            }



        }
   }
   tbody.innerHTML = table

}