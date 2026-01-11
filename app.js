const addBookmarkBtn = document.querySelector("#addBookmarkBtn");
const inp = document.querySelector("#bookmarkInput");
const listTry = document.querySelector("#bookmarkList");
console.log(listTry);

let arrayBook = JSON.parse(localStorage.getItem("library")) || [];

render();

addBookmarkBtn.addEventListener("click", (event) => {
  const inpvalue = inp.value.trim();

  if (inpvalue) {
    arrayBook.push(inpvalue);
    localStorage.setItem("library", JSON.stringify(arrayBook));
    inp.value = "";
    render();
  }
  //   console.log(arrayBook);
});

function render() {
  // console.log();

  listTry.innerHTML = arrayBook
    .map((item, index) => {
      console.log("hello");

      return `<li id="${index}">
      <a href="${item}">${item}</a>
      <button class="delete" type="button">delete</button>
      </li>`;
    })
    .join("");
}

listTry.addEventListener("click", (event) => {
  // console.log(event.target);

  if (event.target.classList.contains("delete")) {
    const li = Number(event.target.parentNode.id);
    arrayBook.splice(li, 1);
    localStorage.setItem("library", JSON.stringify(arrayBook));
    render();
  }
});

// render();

// addBookmarkBtn.addEventListener("click", (event) => {
//     const previousCode = bookmarkList.innerHTML;
//     let arrayToInner = [];
//     arrayToInner.push(previousCode);

//     arrayToInner.push(
//         `<li class="liGlobal"><a href="${inp.value}">${inp.value}</a><button class="delete" type="button">delete</button></li>`
//     );

//     bookmarkList.innerHTML = arrayToInner.join("");
//     const liGlobal = document.querySelector('.liGlobal');
//     liGlobal.addEventListener('click', innerEvent => {
//         // console.log(innerEvent.target.classList);

//         if (innerEvent.target.classList[0] === 'delete') {
//             console.log('hello');
//             liGlobal.classList.add('deleted');
//             const deletedLi = document.querySelector('.deleted');
//             deletedLi.style.display = 'none';
//         }
//     })

//   // console.log(inp.value);
// });
