const bodymenu = document.getElementById('body')
const menu = document.querySelectorAll('li')

/*
menu.forEach((val)=>{
    
  val.addEventListener('click', function(){
    let value = this.classList.value;
    //bodymenu.style.backgroundColor = value
    bodymenu.style.backgroundColor=value;
  })
})
*/

menu.forEach((val)=>{
    
  val.addEventListener('click', function(){
    let value = this.classList.value;
    let color = '';
    switch (value) {
      case 'red':
        color = 'rgb(146, 46, 46)';
        break;
      case 'blue':
        color = 'rgb(54, 54, 151)';
        break;
      case 'green':
        color = 'rgb(57, 134, 57)';
        break;
      case 'yellow':
        color = 'rgb(206, 206, 81)';
        break;
      default:
        color = 'red'
        break;
    }
    bodymenu.style.backgroundColor=color;
  })
})