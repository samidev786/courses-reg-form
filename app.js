let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let phoneInput = document.getElementById("phone");
let coursesInput = document.getElementById("courses");
let educationInput = document.getElementById("education");
let nationalityInput = document.getElementById("nationality");
let button = document.querySelector(".submit-btn");
let fNameInput = document.getElementById("f-name");

// FIREBASE INIT 
(() => {
    const firebaseConfig = {
    apiKey: "AIzaSyCrGJYQ9kjaD8vcPU_kqAlpeegCWYAY2E4",
    authDomain: "courses-form-system.firebaseapp.com",
    projectId: "courses-form-system",
    storageBucket: "courses-form-system.firebasestorage.app",
    messagingSenderId: "65175865892",
    appId: "1:65175865892:web:7fa080d8ac3a42821e26b1"
  };
  firebase.initializeApp(firebaseConfig)
  console.log(firebase)
})();

const showToast = (text) => {
    Toastify({
  text: text,
  duration: 3000,
//   destination: "https://github.com/apvarun/toastify-js",
//   newWindow: true,
//   close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();
}

const submitForm = async (e) => {
    e.preventDefault()
    let id = await firebase.database().ref("students").push().getKey();
    let student = {
     name:nameInput.value,
     email:emailInput.value,
     phone:phoneInput.value,
     courses:coursesInput.value,
     education:educationInput.value,
     nationality:nationalityInput.value,
     id,
     fatherName:fNameInput.value
    }
    await firebase.database().ref("students").child(id).set(student);
    showToast("Form Submitted Successfully!");
    document.querySelectorAll("input").forEach((inp)=>{
    inp.value = "";
    })
    coursesInput.value = "selected"
}
button.addEventListener("click",submitForm)