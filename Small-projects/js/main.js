
// project-eight-start
// {
// // const passInput = document.getElementById('passIp');
// //     const togglePass = document.getElementById('togglePass');
// //     const eyeOpen = document.getElementById('eyeOpen');
// //     const eyeClosed = document.getElementById('eyeClosed');

// //     togglePass.addEventListener('click', () => {
// //       const isPassword = passInput.type === 'password';
// //       passInput.type = isPassword ? 'text' : 'password';
      
// //       eyeOpen.style.display = isPassword ? 'none' : 'block';
// //       eyeClosed.style.display = isPassword ? 'block' : 'none';
// //     });
// }
// project-eight-end


// project-16-start
// let menuIcon = document.querySelector('#menu-icon');
// let navbar = document.querySelector('.navbar');

// menuIcon.addEventListener('click', function () {
//   navbar.classList.toggle('active');

//   if (navbar.classList.contains('active')) {
//     menuIcon.innerHTML = '<i class="fa-solid fa-x" style="color: white;"></i>';
//   } else {
//     menuIcon.innerHTML = '<i class="fa-solid fa-bars" style="color: white;"></i>';
//   }
// });

// const header = document.querySelector(".header");

// window.addEventListener("scroll", function () {
//   header.classList.toggle("sticky", window.scrollY > 100);
// });
// project-16-end

// project-17-start 
// var element=document.querySelector('img')
// document.addEventListener('mousemove',function(e){
//      element.style.left=e.clientX+'px';
//      element.style.top=e.clientY+'px';
// })
// project-17-end




// project-18-start 

// first-way 

// var mainImg=document.querySelector("#main-img");
// var images=document.querySelectorAll('.img-item');

// for(var i=0;i<images.length;i++){
//     images[i].addEventListener('click',function(e){
//         var src=e.target.getAttribute('src');
//         mainImg.setAttribute('src',src)
//     })
// }  

// second-way 

// var mainImg = document.querySelector("#main-img");
// var images = document.querySelectorAll('.img-item');

// for (var i = 0; i < images.length; i++) {
//   images[i].addEventListener('click', function (e) {
//     var src = e.target.getAttribute('src');
//     mainImg.setAttribute('src', src);

   
//     for (var j = 0; j < images.length; j++) {
//       images[j].classList.remove('active');
//     }

    
//     e.target.classList.add('active');
//   });
// }

// project-18-end

// project-19-start 
// var chess = "";

// for (var row = 0; row < 8; row++) {

//     for (var col = 0; col < 8; col++) {

//         if ((row + col) % 2 == 0) {
//             chess += '<span class="white"></span>';
//         } else {
//             chess += '<span class="black"></span>';
//         }

//     }

//     chess += "<br>";
// }

// document.getElementById("chess").innerHTML = chess;
// project-19-end 



// project-20-start

// version-1 
// const clock=document.getElementById('clock');
// function updateClock(){
//     clock.textContent =new Date().toLocaleTimeString();
// }
// updateClock();
// setInterval(updateClock,1000)

// // version-2
// const clock = document.getElementById('clock');
//     const dateEl = document.getElementById('date');

//     function updateClock() {
//       const now = new Date();
      
//       // تحديث الوقت
//       clock.textContent = now.toLocaleTimeString();

//       // تحديث اليوم والتاريخ (مثال: Friday, December 25, 2026)
//       const options = { 
//         weekday: 'long', 
//         year: 'numeric', 
//         month: 'long', 
//         day: 'numeric' 
//       };
//       dateEl.textContent = now.toLocaleDateString('en-US', options);
//     }

//     updateClock();
//     setInterval(updateClock, 1000);
// project-20-end
